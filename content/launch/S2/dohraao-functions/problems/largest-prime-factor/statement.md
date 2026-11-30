Mr. Iyer runs the maths club at a school in Chennai. Every Friday he writes a number `n` on the board. The students break it into prime factors, and the **biggest prime in the break-up** wins a star for the team that finds it first.

For example, 360 = 2 × 2 × 2 × 3 × 3 × 5, so the answer for 360 is 5. A prime number is its own answer: the answer for 97 is 97.

You get `t` numbers. **For each number `n`, print the largest prime that divides `n`.**

Write a function `largestPrimeFactor(n)` that returns this prime. The numbers can be as big as 10^12, so use `long long` in C++ and `long` in Java.

Every `n` is at least 2, so every `n` has at least one prime factor.
