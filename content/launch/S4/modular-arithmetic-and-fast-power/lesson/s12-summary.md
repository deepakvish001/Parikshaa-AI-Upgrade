- **Why mod.** Counting answers pass 64 bits fast. Keep every value in 0..M − 1 and reduce after each `+`, `-` and `*`. The 3 rules make that always correct; division and comparison have no rule.
- **Products.** Both factors below M = 10^9+7 gives a product below about 1.0 · 10^18. Reduce inputs up to 10^18 first. Write `a * b % MOD * c % MOD`. Write MOD as the integer `1000000007`.
- **Negatives.** `%` keeps the sign. `(a - b + MOD) % MOD` after a subtraction, `(x % MOD + MOD) % MOD` for any x, `Math.floorMod` in Java.
- **Binary exponentiation.** `base = a % m`, `result = 1 % m`; if the bit is 1, `result = result * base % m`; square `base`; shift b. Invariant: result · base^b ≡ a^b. 60 loops and at most 120 multiplications for b ≤ 10^18.
- **Big moduli.** For m up to 10^18, `(__int128) a * b % m` in C++, double-and-add in Java.
- **Matrices.** A linear recurrence of order k is a k × k matrix power: k^3 · log n.
- **Inverse.** For a prime M and a ≢ 0: a^(−1) = a^(M − 2). P/Q prints as P · Q^(−1).
- **Exponents.** a^e ≡ a^(e mod (M − 1)) for a ≢ 0 mod a prime M. Handle a ≡ 0 apart.
- **C(n, r).** `fact` up, 1 Fermat inverse for `invFact[N]`, then `invFact[i - 1] = invFact[i] * i % MOD` down; each query is 2 products.

**Revision card.** The card below holds the whole chapter. Cover the back and say it from memory before the practice set.

**Next.** The practice problems use each tool once or twice: a ledger of +, − and × operations with values up to 10^18, sums of squares with the inverse of 6, a power whose exponent has 10^5 digits, the last digits of a huge power, mulmod with a modulus up to 10^18, passwords with at least 1 vowel, a geometric sum, a power tower, the average of a range as a fraction, C(n, r) queries, Fibonacci at n = 10^18, repeated squaring, the divisor sum from a factorization, and range products with inverse prefixes. After that comes the next chapter of this module, constructive basics: building an answer instead of searching for one.
