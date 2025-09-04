"use client";

import React, { useState } from "react";

const LoginPage: React.FC = () => {
	const [userType, setUserType] = useState<"student" | "parent" | "admin">(
		"student"
	);
	const [username, setUsername] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [message, setMessage] = useState<string>("");

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			const response = await fetch("/api/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ userType, username, password }),
			});
			const result = await response.json();
			if (response.ok) {
				setMessage(`Login successful for ${userType}: ${result.message}`);
				// Store token in localStorage or cookies, redirect to dashboard
			} else {
				setMessage(result.message || "Login failed");
			}
		} catch (error) {
			setMessage("Error connecting to server");
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-100">
			<div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
				<h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
					School Login
				</h2>
				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							User Type
						</label>
						<select
							value={userType}
							onChange={(e) =>
								setUserType(e.target.value as "student" | "parent" | "admin")
							}
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						>
							<option value="student">Student</option>
							<option value="parent">Parent</option>
							<option value="admin">Administrator</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Username
						</label>
						<input
							type="text"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							placeholder="Enter username"
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Password
						</label>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="Enter password"
							className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>
					<button
						type="submit"
						className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
					>
						Login
					</button>
				</form>
				{message && (
					<p
						className={`mt-4 text-center ${
							message.includes("successful") ? "text-green-600" : "text-red-600"
						}`}
					>
						{message}
					</p>
				)}
			</div>
		</div>
	);
};

export default LoginPage;
