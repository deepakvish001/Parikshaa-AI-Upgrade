**"I'll take the mod once, at the end."** It is tempting: add or multiply everything, then print `total % MOD`. It fails as soon as any value passes 9.2 · 10^18, and in a counting problem that happens within a few steps. The overflowed value is not "the right answer, only big". It has lost its high bits, so its remainder is wrong too. In C++ signed overflow is undefined behaviour, so the compiler may even break the code around it. In Java it wraps without a word. Either way, the final `%` cannot repair it.

A concrete case: 2^100 by `r = r * 2` and 1 mod at the end. After 63 doublings r has left the `long long` range, and the last 37 doublings work on garbage. With `r = r * 2 % MOD` at each step, every r stays below 2.1 · 10^9 and the answer is right: 976371285.

**The rule behind it.** The 3 rules say that reducing early is always allowed. Reducing late is allowed only if nothing overflowed in between. So reduce after **every** `+`, `-` and `*` that can grow the value. 2 small exceptions are safe: adding a few values below M before 1 mod (a + b + c is below 3.1 · 10^9), and `a * b + c` before the mod.

**Other wrong beliefs.**

- **"The mod of a difference is the difference of the mods."** Only after `+ MOD`. (3 − 5) mod 7 is 5, not −2.
- **"I can divide after the mod."** n(n + 1)/2 mod M is not (n(n + 1) mod M) / 2. For n = 44700, n(n + 1) = 1998134700, which is 998134693 mod M, an odd number. Halving it gives 499067346, but the true answer is 999067350. Multiply by the inverse of 2, or halve the even factor before any mod.
- **"a^(b^c) is a^(b · c)."** No. (a^b)^c = a^(b · c), but a^(b^c) is a tower: 2^(3^2) = 2^9 = 512, while (2^3)^2 = 64.
- **"Fermat works for any modulus."** Only for a prime M, and only for an a that M does not divide.
- **"Reduce the exponent mod M."** The exponent reduces mod M − 1, never mod M.
- **"The largest remainder belongs to the largest answer."** Remainders lose the order. Compare the true values.
