**Recap from S2.** You wrote fast power by recursion: a^b = (a^(b/2))^2, times 1 more a when b is odd. Each call halves b, so it takes about log2 b calls. That version is correct, and worked example 2 keeps it as a check. Most contest code uses a loop instead: no recursion, and a short proof by its invariant.

**The idea: the bits of b.** Write b in binary. 45 = 101101 in base 2 = 32 + 8 + 4 + 1, so a^45 = a^32 · a^8 · a^4 · a^1. The powers a, a^2, a^4, a^8, a^16 and a^32 come by squaring, 1 squaring each. So walk the bits of b from the lowest. Keep `base` = a^(2^i), square it at every step, and multiply it into `result` when bit i is 1.

```
powMod(a, b, m):
    base = a % m, result = 1 % m
    while b > 0:
        if b is odd: result = result * base % m
        base = base * base % m
        b = b / 2            (drop the lowest bit)
    return result
```

**The invariant.** At the top of every loop, result · base^b ≡ a^b (mod m), with the current values of result, base and b. At the start it reads 1 · a^b. If b is odd, b = 2k + 1, and result · base^(2k + 1) = (result · base) · (base^2)^k: the new result is result · base, the new base is base^2, and the new b is k. If b is even, b = 2k, and base^(2k) = (base^2)^k: only base and b change. Either way the product stays the same. The loop ends at b = 0, where base^0 = 1, so result is a^b. This is the whole proof, and it is what to say in an interview.

**The cost.** b loses 1 bit per loop, so the loop runs once per bit: 60 times for b = 10^18, since 2^59 < 10^18 < 2^60. Each loop does 1 squaring, plus 1 more multiplication for each bit that is 1. 10^18 has 24 bits that are 1, so the total is 60 + 24 = 84 multiplications. Worked example 2 counts exactly 84. The plain loop `r = r * a % m`, b times, would need 10^18.

**3 details.**

- `result = 1 % m`, not 1. When m = 1 every answer is 0, so a^0 mod 1 must print 0. Worked example 2 prints `2^0 mod 1 = 0`.
- `base = a % m` first. a may be 10^18, and `a * a` would overflow.
- Both factors are below m before each `*`, so each product is below m^2. That fits in `long long` for m up to about 3 · 10^9. For 10^9+7 it is at most about 1.0 · 10^18.

**Worked example 2** prints 3^45 mod M = 644897553, 3^(10^18) mod M with its 84 multiplications, and checks the loop against the S2 recursion on 1000 pseudo-random pairs: they agree on all 1000.

**Moduli up to 10^18: mulmod.** If m is near 10^18, 2 values below m multiply to about 10^36, and `a * b % m` overflows even in `unsigned long long`. There are 2 fixes.

- **C++: `__int128`.** `(long long) ((__int128) a * b % m)` does the product in 128 bits, where 10^36 fits easily. It is 1 line and fast. `__int128` is a GCC and Clang extension. Every big judge has it, but MSVC does not.
- **Java, or anywhere: double-and-add.** Do for multiplication what binary exponentiation does for powers. Walk the bits of b, keep a, 2a, 4a, ... mod m by doubling, and add them into the result. Every value stays below 2m, about 2 · 10^18, so a plain `long` is safe. It costs about 60 additions per product, so a power takes about 60 · 60 steps. That is slower, but fine for thousands of queries. Java also has `Math.multiplyHigh(a, b)`, the top 64 bits of the product, but a remainder from it takes care; the doubling loop is simpler to get right.

Worked example 2 ends with the prime P = 10^18 + 9: C++ with `__int128`, Java with double-and-add, and the same output. It checks 2^(P − 1) mod P = 1 (Fermat's theorem, in the division section) and (P − 1) · (P − 1) mod P = 1, since P − 1 ≡ −1.

**The same loop works on matrices.** The loop only needs a product that is associative and a value that acts as 1. For square matrices, that value is the identity matrix. A linear recurrence such as w(n) = w(n − 1) + 2w(n − 2) + 3w(n − 3) moves 1 step forward with 1 matrix product:

```
[w(k+1)]   [1 2 3] [w(k)  ]
[w(k)  ] = [1 0 0] [w(k-1)]
[w(k-1)]   [0 1 0] [w(k-2)]
```

So w(n) comes from T^(n − 2) applied to the start [w(2), w(1), w(0)], and T^(n − 2) is binary exponentiation on a 3 × 3 matrix: 27 multiplications per matrix product, and about 100 products for n = 10^18. Worked example 4 does exactly this. Fibonacci is the 2 × 2 case.
