At the Diwali mela in Indore, Gopal runs a **lucky digit** stall. You give him your ticket number `n`. He adds up its digits, writes the sum on a slate, and if the sum has two or more digits he adds up the digits again. He stops when only **one digit** is left. That digit is your lucky digit.

He also shouts how many **rounds** of adding he needed. For example, 9875 → 29 → 11 → 2, so the lucky digit is 2 and he needed 3 rounds.

A one-digit ticket needs no adding at all: the ticket 7 gives the digit 7 after 0 rounds.

You get `t` ticket numbers. **For each ticket, print the final digit and the number of rounds.**

Write it with two functions:

- `digitSum(n)` returns the sum of the digits of `n`;
- `solve(n)` calls `digitSum` again and again until one digit is left, and prints the digit and the count of rounds.

Ticket numbers can be as big as 10^18, so use `long long` in C++ and `long` in Java.
