## Problem

**Keep loads under add and set, and report the highest recorded peak of a range, with resets.**

```text
Input      Output
3 8        8
5 2 8      15
3 1 3      12
1 1 2 10   8
2 1 1 1
3 1 2
4 1 2
3 1 2
1 1 3 -4
3 3 3
```

The first answer is 8. Adding 10 to the first two raises peaks to 15 and 12, and setting transformer 1 to 1 keeps 15. The reset makes its peak 1, so the next answer is 12. Transformer 3 keeps 8.

## Understand The Problem

- A peak belongs to one transformer and covers all loads since its last reset.
- A reset does not change loads.
- Loads and peaks can be negative.

> **Note:** The answer is a maximum over time and over the range together.

## Coming Up With The Solution

### Example 1: one transformer

Load 3. Add 5, then -10, then 2: loads 8, -2, 0 and the peak is 8. The waiting total is -3, which alone would never show 8.

**Why this example?** It shows that a waiting tag must remember its own highest point.

### Brute force

Update every transformer in the range one at a time, about 1 billion steps.

### Optimal

Write add x as y -> max(y + x, -inf) and set v as y -> max(y - inf, v). Two such rules give one of the same kind. A tag keeps the final rule (a, b), the highest rule reached (A, B) and a flag that says a reset happened. The new highest rule is read through the old final rule. These rules keep the order of values, so a node's largest load and largest peak are updated directly.

## Writing The Solution

Read the input, call `peakRecorder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maximum-demand-recorder-with-r-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: taking the peak from the final load only. The load may have been higher between two waiting changes.

**For a history question, the lazy tag must carry the history too.**
