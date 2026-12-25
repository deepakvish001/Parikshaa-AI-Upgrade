## Problem

**Add the number of quiet turns over every pattern of every length up to n.**

```text
Input   Output
6 2     168
```

Length 6 has turns with gcd 6, 1, 2, 3, 2, 1. They are quiet for 64, 2, 4, 8, 4 and 2 patterns, which is 84. All six lengths together give 168.

## Understand The Problem

- A pattern is counted once for each turn that keeps it.
- Patterns that are turned copies of each other are still different patterns.
- `k` can be larger than the modulus, so reduce it first.

> **Note:** The turn by `t` ties the places into `gcd(m, t)` groups. Each group needs one colour, so `k^gcd(m, t)` patterns stay the same.

## Coming Up With The Solution

### Example 1: four places

Take length 4 and k = 3. Turn 0 keeps 81 patterns. Turns 1 and 3 have gcd 1 and keep 3 each. Turn 2 has gcd 2 and keeps 9. The total is 96, which is φ(1)·81 + φ(2)·9 + φ(4)·3.

**Why this example?** Every divisor of 4 shows up, so you can see where the totients come from.

### Brute force

Checking every length and turn is about n² / 2 pairs, or 5 · 10^17 at the limit.

### Optimal

Length m has `φ(g)` turns with gcd `m / g`. Put g outside: the lengths g, 2g, 3g, … give `φ(g) · (k + k² + … + k^(n/g))`. The bracket depends only on `n / g`, so cut g into blocks. The prefix sums of φ at `n / j` follow from one fact: `Φ(x) + Φ(x/2) + Φ(x/3) + …` is x(x+1)/2. Sieve the small ones and recurse for the rest.

## Writing The Solution

Read the input, call `quietTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-ring-turns-unchanged-run]]

The time complexity is O(n^(2/3) + √n · log n) and the extra space is O(n^(2/3)).

Common mistake: using the closed form of the geometric sum when k leaves remainder 1. Then the sum is just the number of terms.

**Sum over the divisor first, and only the block ends of the prefix sum matter.**
