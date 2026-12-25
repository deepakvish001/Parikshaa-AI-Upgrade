## Problem

**Count the pairs of lamps whose first joint blink is not later than second `L`.**

```text
Input       Output
5 12        6
4 6 3 5 4
```

Six pairs meet by second 12: both 4s, each 4 with 6, each 4 with 3, and 6 with 3. The lamp with period 5 is always too late.

## Understand The Problem

- The first joint blink of periods `a` and `b` is their least common multiple, `a · b / g`, where `g` is their gcd.
- Equal periods meet at their first blink, but only if that period is at most `L`.
- `n` is up to 100000, but there are at most 50000 different periods.

> **Note:** The bound on the product `a · b` is `L · g`, so it is different for each gcd.

## Coming Up With The Solution

### Example 1: two shared primes

Take periods 6 and 12 with `L = 12`. For `D = 6`, the lamps are 6 · 1 and 6 · 2. With `g = 6` the bound on `u · v` is 12 · 6 / 36 = 2, so the pair is counted. With `g = 3` the bound is 1 and the sign is minus: this takes back the lamp 6 with itself, which `D = 3` had counted as if its gcd were 3. With `g = 1` or 2 the bound is 0.

**Why this example?** It shows how one `D` serves several values of `g`, each with its own bound.

### Brute force

Test every pair of periods with a gcd. Even with equal periods grouped, that is 1.25 billion pairs.

### Optimal

Fix the gcd `g`. Among multiples of `g`, take all pairs with `a · b ≤ L · g`, and remove larger gcds with the Möbius function: the sign for multiples of `g · d` is `μ(d)`. Put `D = g · d`, `a = D · u`, `b = D · v`. Then `u · v ≤ L · g / D²`. For one `D`, prefix counts of its multiples answer each `u` in one step. All pairs `(D, g)` together cost about `A · log² A`. At the end remove the self pairs and halve.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lab-lamps-first-joint-blink-run]]

The time complexity is O(n + A · log² A), A is the largest period and the extra space is O(A · log A).

Common mistake: subtracting `n` self pairs. A lamp with a period above `L` was never counted with itself.

**When the bound depends on the gcd, carry both the gcd and the Möbius divisor.**
