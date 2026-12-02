**The trap.** In C++ and Java, `%` keeps the sign of the left side. `7 % 5` is 2, but `-7 % 5` is −2, not 3. So after a subtraction the remainder can be negative. With a = 5 and b = 1000000006, `(a - b) % MOD` is −1000000001. Print that and the answer is wrong. Use it as an array index and the program crashes. Multiply it further and every later value is off.

**The fix.** Add M before you take the remainder.

- If a and b are already in 0..M − 1, then a − b is in −(M − 1)..M − 1, so `(a - b + MOD) % MOD` is in 0..M − 1. For the example above it gives 6.
- For any value x at all, even a big negative input, use `(x % MOD + MOD) % MOD`. The inner `%` brings x into −(M − 1)..M − 1, and then the same fix works. In Java, `Math.floorMod(x, MOD)` does this in 1 call.

Why is a single `+ MOD` not enough for any x? Take x = −3 · 10^9. Then x + M is still negative. The inner `%` must come first.

**Where negatives come from.** Not only from a − b. Answers of the form "all minus bad" (the total minus the cases you must leave out), sums with alternating signs, a negative coefficient in a formula, a negative input value, and `pre[r] - pre[l - 1]` on prefix sums kept mod M. In each place, add `+ MOD` once, right at the subtraction, and the rest of the program never sees a negative value.

**Worked example 1: a polynomial at a huge x.** Evaluate P(x) = 3x^3 − 5x^2 + 7x − 2 mod M for x = 2, 10, −3, M, M + 1 and 10^18. Horner's rule writes P(x) = ((3x − 5)x + 7)x − 2, so the loop is `r = r * x + c`, with 1 multiplication per coefficient. The program does 2 things right. It reduces x with `norm(x)` before the loop, because 10^18 times a value near 10^9 is 10^27. And it passes each coefficient through `norm`, so −5 becomes 1000000002 and r never goes negative. Every answer is checked against a term-by-term sum.

Guess the outputs first. P(2) = 24 − 20 + 14 − 2 = 16. P(M) is the same as P(0) = −2, so it prints M − 2 = 1000000005. P(M + 1) is P(1) = 3. P(−3) = −149, so it prints 1000000007 − 149 = 999999858. The first 3 lines show the trap and the fix: `-7 % 5` and `(a - b) % MOD` come out negative, and 10^18 reduces to 49.
