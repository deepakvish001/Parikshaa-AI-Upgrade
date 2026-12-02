**The 3 rules.** For any integers a and b and any M ≥ 1:

- (a + b) mod M = ((a mod M) + (b mod M)) mod M
- (a − b) mod M = ((a mod M) − (b mod M)) mod M, read as a value in 0..M − 1
- (a · b) mod M = ((a mod M) · (b mod M)) mod M

Why do they hold? Write a = qM + r and b = sM + t, where r and t are the remainders. Then a + b = (q + s)M + (r + t), and a multiple of M does not change a remainder. For the product, a · b = (qsM + qt + rs)M + r · t: again a multiple of M plus r · t. So only the remainders matter, and you may reduce **at any step, as early as you like**.

That gives the 1 habit of this chapter: **keep every stored value in 0..M − 1, and reduce right after each `+`, `-` or `*`.**

**Why products are safe for M = 10^9+7.** If a and b are both in 0..M − 1, then a · b < M^2, about 1.0 · 10^18. That is under the `long long` limit of 9.22 · 10^18. Even a · b + c with c < M fits, and so does a · b + c · d, below 2.1 · 10^18. But 10 such products added before the mod do not fit: that is up to 10^19. And a product of 3 values, a · b · c, can reach 10^27. **Write `a * b % MOD * c % MOD`**, never `a * b * c % MOD`.

**Reduce the input first.** Inputs can be bigger than M. If x is up to 10^18 and y < M, then `x * y` can reach 10^27 and overflows before `%` runs. Take `x % MOD` once, as soon as you read x. For example, 10^18 mod (10^9+7) is 49, so (10^18 · 10^18) mod M is just 49 · 49 = 2401. Worked example 1 prints both numbers.

**Write MOD as an integer.** Use `const long long MOD = 1000000007;` in C++ and `static final long MOD = 1000000007L;` in Java. `1e9 + 7` is a `double`. Here it happens to be exact, but `x % (1e9 + 7)` does not compile for integers in C++, and a literal like `1e18 + 1` is not exact in a `double`. Write the digits.

**Where the rules stop.** There is no rule for division: (a / b) mod M is not (a mod M) / (b mod M). 6 / 3 = 2, but mod 5 it would be 1 / 3, which is not even a whole number. Division needs the inverse, 4 sections from here. There is also no rule for comparing. If the true answers are 10^12 and 7, their remainders mod M are 999993007 and 7, so "the larger remainder" says nothing about the larger answer. When a problem asks for "the largest value, modulo M", compare the real values (or their logarithms) and take the mod only to print.
