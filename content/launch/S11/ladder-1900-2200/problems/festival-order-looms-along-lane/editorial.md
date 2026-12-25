## Problem

**For each question, find the largest h such that h looms on the path reach at least c·h metres.**

```text
Input        Output
5 3          4
4 9 7 10 2   2
1 1 2 2      0
4 3 1
4 5 4
3 3 8
```

The first path has four looms of at least 4 metres. The second has two looms of at least 8 metres. The third has one loom of 7 metres and step 8.

## Understand The Problem

- The path includes both end houses.
- Size `h` needs `h` looms with `reach >= c * h`.
- If a size works, every smaller size works too.

> **Note:** Parents have smaller numbers, so every house can be built from its parent in one pass.

## Coming Up With The Solution

### Example 1: one path with mixed looms

A path has reaches 12, 3, 8, 8 and the step is 3. Size 1 needs one loom of 3: yes. Size 2 needs two of 6: yes, 12 and 8. Size 3 needs three of 9: only 12. So the answer is 2.

**Why this example?** A longer path does not mean a bigger order, because the needed length grows with the size.

### Brute force

Collect and sort the path for every question. That is about 6·10^9 steps at the limits.

### Optimal

Keep, for every house, a count tree over the reaches from the main house down to it; it copies only one branch of its parent's tree. The tree of the path `u..v` with meeting house `w` is `u + v - w - parent(w)`. Now look for the largest value of `min(number of looms >= t, t / c)`. The first part falls as `t` grows and the second rises. Walk down the value tree: at the split value `t`, if the count is at most `t / c`, that count works, so record it and search the shorter values; otherwise record `t / c` and search the longer ones. Find `w` with heavy-light chains.

## Writing The Solution

Read the input, call `biggestOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-order-looms-along-lan-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: removing the meeting house's tree twice, which loses its loom.

**When one side falls and the other rises, a single walk down the values finds where they cross.**
