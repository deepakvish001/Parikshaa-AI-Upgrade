## Problem

**For every number k of steel pipes, find the cheapest set of n - 1 pipes that connects all plots.**

```text
Input     Output
5 8       22 14 10 12 18
1 2 9 0
2 3 7 0
3 4 4 0
4 5 2 0
1 2 1 1
2 3 3 1
3 4 6 1
4 5 8 1
```

The plastic tree costs 22. The four steel pipes change the cost by -8, -4, +2 and +6, so the answers are 22, 14, 10, 12 and 18.

## Understand The Problem

- A plan has exactly `n - 1` pipes, so it has no loop.
- `k` counts steel pipes exactly, not at most.
- Some values of `k` can be impossible at both ends.

> **Note:** Forcing more steel can make the plan cheaper or dearer. The cost first falls and then rises.

## Coming Up With The Solution

### Example 1: two steel pipes, one dear plastic pipe

Take the plastic pipes 1-2 (1), 2-3 (9), 3-4 (1) and the steel pipes 1-3 (4), 2-4 (5). The plastic tree costs 11. The pipe 1-3 pushes out 2-3: change -5. The pipe 2-4 now closes a loop with 1-2, 1-3 and 3-4. The 9 is gone, so it pushes out a pipe of 1: change +4. The answers are 11, 6, 10 and -1.

**Why this example?** Compared with the first tree only, the second pipe would seem to save 9 again.

### Brute force

Trying all sets is hopeless. Building the plastic part again for each steel pipe costs about 80 million steps.

### Optimal

Make every steel pipe cheaper by `x`. A steel pipe `e` is in the best tree when its ends are not joined by cheaper steel pipes and plastic pipes below `c_e - x`. As `x` grows, this stays true, so steel pipes only enter. Each enters at its own change, and the answer for `k` is the plastic tree plus the `k` smallest changes. To get them, insert steel pipes from cheap to dear, skip those that close a steel loop, and replace the dearest plastic pipe on the loop. A path walk costs O(n). A missing plastic pipe gets a huge price, which shows the impossible values.

## Writing The Solution

Read the input, call `leastCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-pipes-exactly-k-steel-run]]

The time complexity is O(m log m + n^2) and the extra space is O(n + m).

Common mistake: measuring every steel pipe against the first plastic tree.

**Matroid exchange makes the cost convex in k, so sorted single swaps give every k.**
