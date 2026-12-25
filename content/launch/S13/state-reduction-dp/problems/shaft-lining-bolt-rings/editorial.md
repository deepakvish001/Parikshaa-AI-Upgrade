## Problem

**Line the shaft with sections, each a multiple of the one above, at the smallest cost.**

```text
Input       Output
6 4         15
3 4 9 5
8 6 7 1 9
```

2 metres above 4 metres cost 4 + 5 and a joint of 6, together 15. The order 4 above 2 is cheaper but not allowed.

## Understand The Problem

- The rule looks only at direct neighbours, but multiples pass on: every length divides all lengths below it.
- A joint belongs to a depth, not to a length.
- Lengths stop at `k`, the shaft at `n`.

> **Note:** There is always a plan with sections of 1 metre.

## Coming Up With The Solution

### Example 1: ten metres

Take 10 metres, and let the first section have 4. The 6 metres below must be a sum of multiples of 4, and that is impossible. With a first section of 2, the 8 metres left can be 2 + 2 + 4, 4 + 4 or 8.

**Why this example?** A choice can be dead long before the bottom.

### Brute force

Remember the depth and the last length. That is up to 100000 · 20000 pairs, with many next lengths for each.

### Optimal

Look from the bottom. If all remaining lengths are multiples of `L`, the metres left are `t · L`. So the useful pairs are only the divisors of each number, about `n · ln n` together. Let `best(L, t)` be the cheapest lining of the lowest `t · L` metres with multiples of `L`. Go from `L = k` down to 1. First take the minimum of `best(pL, t / p)` over the primes `p` that divide `t`. This covers all plans whose top section is longer than `L`. Then try a top section of exactly `L`: its price, the joint and `best(L, t - 1)`. The answer is `best(1, n)`.

## Writing The Solution

Read the input, call `leastLining`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shaft-lining-bolt-rings-run]]

The time complexity is O(n · log n · log log n) and the extra space is O(n · log k).

Common mistake: keeping only the cheapest plan for every depth. Its last length may block everything below.

**Ask what the rest must look like, and most states are gone.**
