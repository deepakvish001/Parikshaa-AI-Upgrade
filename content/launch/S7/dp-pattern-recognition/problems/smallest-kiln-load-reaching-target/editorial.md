## Problem

**Among all sets of orders that weigh at least w, find the smallest weight.**

```text
Input     Output
4 10      10
4 7 5 3
```

With orders 4, 7, 5 and 3 and a mark of 10, the pair 7 + 3 hits 10 exactly, so nothing smaller is possible.

## Understand The Problem

- Each order is used once or not at all.
- The load may pass `w`, but we want it as small as possible.
- `-1` happens only when the sum of all weights is below `w`.

> **Note:** The number of orders is small, but the number of sets is huge. The totals, on the other hand, are few.

## Coming Up With The Solution

### Example 1: a case where big orders mislead

Take orders 9, 5, 4 and a mark of 8. The reachable totals are 0, 4, 5, 9, 13, 14 and 18. The first one from 8 is 9.

**Why this example?** No set hits the mark exactly, so the answer is the next total that exists.

### Brute force

Try every set of orders. With 100 orders there are about 10^30 sets.

### Optimal

Keep a table of which totals can be made. Start with only 0. For each order, every old total `s` gives `s + weight`. Go from high totals to low, so one order is not used twice. At the end walk up from `w` and return the first marked total.

## Writing The Solution

Read the input, call `smallestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-kiln-load-reaching-ta-run]]

The time complexity is O(n · S), S is the sum of all weights and the extra space is O(S).

Common mistake: walking the totals upwards while adding an order. Then the same order is loaded again and again.

**When the sum of the values is small, work over totals, not over sets.**
