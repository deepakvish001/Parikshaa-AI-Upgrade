## Problem

**Find where the sequence a^i mod N enters its cycle and how long the cycle is.**

```text
Input   Output
2       2 6
2 36    0 9
4 19
```

For a = 2 and N = 36 = 4 · 9, the part 4 shares a prime with a and becomes 0 from tile 2. The part 9 cycles with length 6. So mu = 2 and lam = 6.

## Understand The Problem

- `mu` counts the tiles that are never seen again.
- `lam` is the smallest positive cycle length.
- The first tile is `1 mod N`, not `a`.

> **Note:** N and a are up to 10^18, and a can be 0 or larger than N.

## Coming Up With The Solution

### Example 1: two parts

Take a = 6 and N = 40 = 8 · 5. The prime 2 appears 3 times in N and once in 6, so that part is 0 from tile 3. Modulo 5, 6 is 1, so the length is 1. The answer is 3 1.

**Why this example?** It shows the two parts working separately.

### Brute force

Make pot after pot and stop at the first repeat. The cycle can be close to 10^18 long.

### Optimal

Factor N with Pollard rho. For a prime p with exponent e that divides a exactly v times, a^i is 0 modulo p^e from i = ceil(e / v). The largest such value is mu. The other primes make a modulus where a is invertible, so the pots cycle from the start and lam is the order of a there. The order divides Euler phi of that modulus. Factor phi, and for every prime factor q, counted with repeats, divide L by q if a^(L/q) is still 1.

## Writing The Solution

Read the input, call `colourLoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repeating-glaze-colours-tail-a-run]]

The time complexity is O(t · N^(1/4) + t · log^4 N) and the extra space is O(log N).

Common mistake: printing phi itself, or taking the tail to be the exponent e when a holds p more than once.

**Split the modulus into the part that dies and the part that turns.**
