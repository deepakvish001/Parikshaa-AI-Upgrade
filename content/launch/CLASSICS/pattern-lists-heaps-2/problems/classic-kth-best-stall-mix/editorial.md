## Problem

**Among all `2^n` mixes, the empty one included, find the k-th largest total.**

```text
Input    Output
3 4      2
3 -5 4
```

The best mix takes 3 and 4 for 7. The losses in order are 0, 3, 4 and 5, so the 4th value is 7 - 5 = 2.

## Understand The Problem

- The empty mix is a real mix with value 0.
- Equal totals from different mixes are counted separately.
- Stalls with loss are simply never taken by the best mix.

> **Note:** Adding a loss-making stall and dropping a profit-making one both cost its absolute value.

## Coming Up With The Solution

### Example 1: one gain and one loss

Take profits 6 and -1. The best value is 6. The costs are 1 and 6. The losses in order are 0, 1, 6 and 7, so the values are 6, 5, 0 and -1. The 3rd value is 0, which is the empty mix.

**Why this example?** The empty mix appears in the middle of the list, not at its end.

### Brute force

Build all `2^n` sums and sort them. With 100000 stalls this is far beyond any computer.

### Optimal

Start from the sum of positive profits. Now we need the k smallest sums from the sorted absolute values. Keep choices in a min-heap, each with its last index `i`. From it make two: add `i + 1`, or replace `i` with `i + 1`. Every non-empty choice has exactly one parent, and a child is never smaller, so the pops come in order. Stop after `k - 1` pops. An interviewer may next ask why no set of seen choices is needed.

## Writing The Solution

Read the input, call `kthLargestSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-kth-best-stall-mix-run]]

The time complexity is O(n log n + k log k) and the extra space is O(n + k).

Common mistake: throwing away equal totals, or leaving out the empty mix.

**Turn signs into costs, then grow the cheapest choice first.**
