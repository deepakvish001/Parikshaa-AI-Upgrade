## Problem

**Cut a ring of fields into k stretches with the smallest sum of squared water totals.**

```text
Input     Output
4 2       32
3 1 1 3
```

The total is 8, so the best two gates draw 4 each. That needs the stretch 3, 1 and the stretch 1, 3, giving 32.

## Understand The Problem

- A gate costs the square of the water of its whole stretch.
- Stretches are non-empty and may wrap from field n to field 1.
- Exactly k gates are built.

> **Note:** The square of a block sum is Monge: the best last cut of a line DP only moves right.

## Coming Up With The Solution

### Example 1: a wrap that matters

Water 3 9 3 1 with 2 gates. As a line, the two parts are 3 and 13, 12 and 4, or 15 and 1, so the best wear is 144 + 16 = 160. On the ring the stretch 9 alone is possible, with 3, 1, 3 wrapping round: 81 + 49 = 130.

**Why this example?** It shows that a stretch across the end of the list can win.

### Brute force

Try all n starts and a full DP for each: far too slow at n = 10000.

### Optimal

Solve the line starting at field 1 by divide and conquer and remember its cuts. Some best ring split has a gate between field 1 and the first cut c1. Also solve start c1. Optimal cuts move only forward as the start moves forward, so for a start in the middle each cut lies between the cuts of the two ends. Recurse on both halves. Each level of this recursion costs about one pass over the ring.

## Writing The Solution

Read the input, call `leastWear`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-canal-gates-squared-wear-run]]

The time complexity is O((n + k · log n) · log n · log n) after the first DP of O(k · n log n) and the extra space is O(k · n).

Common mistake: solving only the straight line.

**On a ring with a Monge cost, divide and conquer on the starting point too.**
