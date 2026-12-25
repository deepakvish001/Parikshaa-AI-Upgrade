## Problem

**Count the different rounds of the map x to a·x mod m.**

```text
Input   Output
2       3
7 2     2
12 2
```

With 7 beds, multiplying by 2 gives the rounds {0}, {1,2,4} and {3,6,5}. With 12 beds, most beds lead into {0} or {4,8}, so there are 2 rounds.

## Understand The Problem

- A bed leads to exactly one bed, so every walk ends in one round.
- `a` may share primes with `m`, or be `0`.
- `m` is far too large to visit every bed.

> **Note:** Beds that are only on the way into a round do not add rounds.

## Coming Up With The Solution

### Example 1: 18 beds, a = 4

Remove the prime 2 from 18 to get M = 9. The divisors 1, 3, 9 have phi 1, 2, 6 and the order of 4 is 1, 1, 3. So there are 1 + 2 + 2 = 5 rounds.

**Why this example?** It shows a shared prime that must go, and two different round lengths.

### Brute force

Walk from every bed and mark visited beds. It takes m steps, up to 10^12 for one garden.

### Optimal

Write m as M·N where N holds the primes of a. Modulo N the number a^t becomes 0, so a bed on a round is fixed by its remainder modulo M, where a is invertible. Group the numbers modulo M by d = M / gcd(x, M): there are phi(d) of them, and they turn in rounds of length ord_d(a). Get the order modulo p by shrinking p - 1, then raise to p^j by multiplying by p only when needed. Orders for a product are the lcm.

## Writing The Solution

Read the input, call `countRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-boy-rounds-in-garden-run]]

The time complexity is O(sqrt(m) · w + D · log m), w small, D the number of divisors and the extra space is O(D).

Common mistake: dividing by gcd(m, a) only once, or multiplying the order by p at every power without checking.

**Throw away the primes of a, then count cycles divisor by divisor.**
