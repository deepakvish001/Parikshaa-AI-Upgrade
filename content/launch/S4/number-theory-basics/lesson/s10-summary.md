- **Pick the tool by the input.** 1 number up to 10^12: trial division to √n. Many numbers up to 10^6 or 10^7: a sieve once, then look-ups. Many numbers up to 10^12: trial division by the 78498 primes up to 10^6. A value for every x up to N: the multiples walk. n up to 10^18: a formula or a gcd.
- **The sieve.** Primes only, from `p * p`, stop when `p * p > N`, 64-bit products. About N ln ln N, 2.28 crossings per number at 10^7. `vector<char>` or `vector<bool>`, `boolean[]`. Prefix counts `cnt[r] - cnt[l - 1]`. 1 is not prime.
- **SPF sieve.** Set `spf[j] = p` only if it is still 0; leftovers take `spf[x] = x`. Factorize by dividing by `spf[x]`: at most about log2 x steps. 40 MB of `int` at 10^7.
- **Multiples walk.** `for d: for j = d, 2d, ...`: d(x) and σ(x) for all x in N ln N. φ: `phi[j] -= phi[j] / p` over primes, N ln ln N.
- **gcd.** gcd(a, b) = gcd(a, b − a), so a list's gcd is the gcd of a1 and the differences; adding x to all keeps the differences. gcd(0, x) = x. Prefix and suffix gcd: outside l to r is `gcd(pre[l - 1], suf[r + 1])`.
- **lcm.** `a / g * b`. If it can pass a cap C, test `a / g > C / b` first, or use `__int128` or `Math.multiplyHigh`.
- **Trial division.** `for (i = 2; i * i <= n; i++)` with 64-bit i, divide each factor out fully, the bound shrinks, a leftover n > 1 is 1 prime.
- **Formulas.** n = p1^e1 · ... · pk^ek: d = (e1 + 1)...(ek + 1), σ = product of (1 + p + ... + p^e), φ = product of p^(e − 1)(p − 1). Odd d(n) means a perfect square; fix `sqrtl` by ±1.
- **Legendre.** Exponent of p in n! = ⌊n/p⌋ + ⌊n/p^2⌋ + ...; compute by `n /= p; e += n` so nothing overflows.

**Revision card.** The card below holds the whole chapter. Cover the back and say it from memory before the practice set.

**Next.** The practice problems use each tool once or twice: prime counts for many n, factorization by `spf`, d and σ for many queries, gcd without 1 element, the lcm with a cap, factorization of numbers up to 10^12, reduced fractions, perfect squares up to 10^18, the gcd of differences, prime gaps, a segmented sieve, the largest gcd of a pair, the sum of d up to 10^12, Legendre for any m, square products and the count of distinct prime factors. After that comes modular arithmetic and fast power: answers "modulo 10^9 + 7", and a^b in log b steps.
