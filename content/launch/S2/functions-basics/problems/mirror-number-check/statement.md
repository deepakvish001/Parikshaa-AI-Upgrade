Kavya travels to college every day by city bus, and she collects old bus passes. She calls a pass **lucky** when its number is a **mirror number**: it reads the same from left to right and from right to left. For example, 4554 and 7 are mirror numbers, but 4550 is not.

Kavya has `t` pass numbers. **For each one, print `YES` if it is a mirror number, and `NO` if it is not.**

Some things to keep in mind:

- The number 0 is a mirror number. Every one-digit number is a mirror number.
- A number is written without leading zeros. So 10 read backwards is 01, which is just the number 1, and 10 is **not** a mirror number.
- A pass number can be as big as 4·10^9, and its reverse can be even bigger. This does **not** fit in a 32-bit `int`.

Write it with three functions:

- `reverseNumber(n)` returns `n` with its digits in the opposite order (for example 1230 becomes 321);
- `isMirror(n)` returns true if `n` is a mirror number, and it should use `reverseNumber`;
- `solve()` handles one test case: it reads one number and prints `YES` or `NO`. Your `main` reads `t` and calls `solve()` `t` times.
