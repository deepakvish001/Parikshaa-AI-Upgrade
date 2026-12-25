## Problem

**Count the `+1`/`-1` sequences that stay in the tank and reach both empty and full.**

```text
Input     Output
4 2 1 1   2
```

From level 1 with 4 moves ending at 1, each pair of moves goes to 0 or to 2 and back. Both must appear, so the two orders give 2.

## Understand The Problem

- A sequence is a path of `n` steps of `+1` or `-1` from `s` to `e`.
- It must never leave `0..H`.
- It must visit both `0` and `H`.

> **Note:** Sequences that are bad because they miss 0 and also miss H are removed twice, so add them back once.

## Coming Up With The Solution

### Example 1: a tank with marks 0 to 3

Take `H = 3`, start 1, end 2, three moves. The band 0..3 has the paths up-down-up, up-up-down and down-up-up. Only down-up-up touches 0, and it ends at 2 with a top value of 2. So none touches 3 and 0 together, and the answer is 0.

**Why this example?** It shows that touching one wall is common, and both is much rarer.

### Brute force

Keep, for each level and each pair of "already touched" flags, the number of sequences, move by move. It is O(n · H), up to 10^12.

### Optimal

Let `f(lo, hi)` count the paths that stay in `lo..hi`. The wanted count is `f(0,H) - f(1,H) - f(0,H-1) + f(1,H-1)`. For one band put mirrors at `lo-1` and `hi+1`. Reflecting a bad path at the first mirror it meets, again and again, gives a sum of binomials: paths ending at `e + k·P` minus paths ending at the mirror image `-e + k·P`, with `P = 2(hi - lo + 2)`. There are about `2n/P` terms in each sum, so at most about `n` in total.

## Writing The Solution

Read the input, call `countDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dye-tank-level-touches-empty-a-run]]

The time complexity is O(n + n/H) and the extra space is O(n).

Common mistake: reflecting at each wall only once. A path can bounce between the two walls many times.

**Two walls mean repeated reflection, and "touch both" means inclusion-exclusion over narrower bands.**
