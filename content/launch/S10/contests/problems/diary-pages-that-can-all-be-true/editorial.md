## Problem

**Count the runs of neighbouring pages whose remainder claims can all be true together.**

```text
Input   Output
4       9
4 1
6 3
5 2
4 3
```

Only the run of all four pages holds both page 1 and page 4, which disagree modulo 4, so 9 runs are believable.

## Understand The Problem

- Each page is a congruence; a run is a system of them.
- The day may be huge, so you cannot try days.
- Believable runs stay believable when shortened, so a sliding window works.

> **Note:** Merging with the Chinese remainder theorem builds an lcm that overflows at once, and a page cannot be removed from a merged result.

## Coming Up With The Solution

### Example 1: three pages about powers of two and three

Pages (12, 5) and (8, 1) speak about 4: 5 and 1 both leave 1. Page (9, 2) speaks about 3 and 9: it gives 2 modulo 3, the same as 5. So all three fit.

**Why this example?** Pages with different numbers can still clash through a shared prime power.

### Brute force

Check each pair with the gcd rule `r1 ≡ r2 (mod gcd(m1, m2))`. With 50000 agreeing pages this is over a billion checks.

### Optimal

A system is solvable exactly when it is solvable for each prime on its own. For one prime, all claims must agree with the one with the largest power. That is the same as saying: for every `p^k`, all pages whose `m` it divides give the same remainder modulo `p^k`. A number up to `10^6` has at most 19 prime powers. Keep a count and a remainder for each, add the right page, and drop left pages while it clashes. Each page enters and leaves once.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diary-pages-that-can-all-be-tr-run]]

The time complexity is O(M log log M + n log M) and the extra space is O(M).

Common mistake: checking primes only, or erasing a remainder when one of several pages leaves.

**Split congruences into prime powers and they become simple, removable facts.**
