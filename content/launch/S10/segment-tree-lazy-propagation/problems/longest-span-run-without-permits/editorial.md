## Problem

**Report the longest run of uncovered spans while permits open and close.**

```text
Input   Output
8 8     3
1 2 3   2
1 5 5   2
3 1 8   2
1 3 6
3 1 8
2 2 3
3 1 8
3 1 3
```

With permits (2, 3) and (5, 5) the free spans are 1, 4, 6, 7, 8 and the best run is 3. Adding (3, 6) leaves 1, 7, 8. Closing (2, 3) leaves 1, 2, 7, 8.

## Understand The Problem

- Permits stack: the count of a span matters, not a yes or no.
- A question looks only inside its range.
- A closed permit was opened earlier with the same ends.

> **Note:** A run that is cut by the range end counts only its part inside.

## Coming Up With The Solution

### Example 1: six spans

Open (2, 4) and (4, 5) on 6 spans. Counts are 0 1 1 2 1 0. The free runs have length 1 at both ends. Close (2, 4): counts 0 0 0 1 1 0 and the run 1 to 3 has length 3.

**Why this example?** It shows that a span under two permits stays covered after one closes.

### Brute force

Change counts and scan ranges span by span, about 3 billion steps.

### Optimal

The count is never negative, so free spans are those with count 0, which is the minimum of the block. A node keeps its minimum and the run lengths of the spans at that minimum. A lazy add changes only the minimum. When two children merge, a child whose minimum is higher contributes no run, and the middle run is left suffix plus right prefix.

## Writing The Solution

Read the input, call `freeStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-span-run-without-permi-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: storing a free or blocked flag. It cannot remember how many permits are open.

**When counts cannot go below zero, "zero" is just "equal to the minimum".**
