- **Mask = subset.** Bit i is item i, from 0. The masks 0 to 2^n − 1 are all the subsets. Loop over them with `for (m = 0; m < (1 << n); m++)`.
- **The cost.** 2^20 ≈ 10^6. n · 2^n is fine for n ≤ 20. 1 step per mask is fine up to about n = 25.
- **Subset sums in 2^n.** `low = m & -m`, i = its index, `sum[m] = sum[m ^ low] + w[i]`. Start at m = 1 with `sum[0] = 0`.
- **Submasks.** `for (s = m; ; s = (s - 1) & m) { ...; if (s == 0) break; }`. The loop with `s > 0` skips the empty one. All submasks of all masks: 3^n, fine up to about n = 15 to 17.
- **Prefix XOR.** `px[0] = 0`, stretch l to r is `px[r] ^ px[l - 1]`. A stretch is a pair of prefixes. Count stretches with XOR k with a map and `seen[0] = 1`.
- **XOR of 1 to n.** n, 1, n + 1, 0 for n mod 4 = 0, 1, 2, 3. Then l to r is `f(r) ^ f(l - 1)`.
- **Greedy from the top.** 2^b > 2^b − 1. Try `ans | (1 << b)` from the high bit down and keep it when some valid choice contains it.
- **Each bit on its own.** Pairs: AND ones(ones − 1)/2, OR all pairs minus zeros(zeros − 1)/2, XOR ones · zeros, times 2^b. Stretches: count runs of 0s or 1s, or prefix bits. Totals in 64-bit.
- **Gray code.** `g = i ^ (i >> 1)`, 1 bit per step, the bit at `ctz(i)`. Back: XOR of all right shifts.

**Revision card.** The card below holds the whole chapter. Cover the back and say it from memory before the practice set.

**Next.** The practice problems use each idea once or twice: decoding masks, range XOR, XOR of 1 to n, listing submasks, subset sums with queries, sums over all pairs and all stretches, the greedy AND, Gray code, and shortest or distinct ORs of stretches. After that comes the basics of number theory: divisibility, primes, GCD and modular arithmetic.
