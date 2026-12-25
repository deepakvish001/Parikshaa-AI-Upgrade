## Problem

**Count the cuttings of the row into bundles of two or more sheets whose first sheet is thinnest and last sheet is thickest.**

```text
Input         Output
6             4
1 3 2 4 2 5
```

Only cuts after sheets 2 and 4 are ever possible, and every choice of them works, giving 4.

## Understand The Problem

- Equal thickness is allowed against the first and the last sheet.
- A bundle of one sheet is not accepted.
- The answer can be 0.

> **Note:** The two conditions are about different ends of the bundle and can be handled by two separate stacks.

## Coming Up With The Solution

### Example 1: a wall in the middle

Take 1 2 9 3 4 5. A bundle ending at 5 cannot start before the 9, because 9 is thicker than 5. So it starts at 3 or 4.

**Why this example?** It shows that the maximum rule only cuts off old starts.

### Brute force

ways[i] tries each start while keeping the minimum and maximum. This takes 5 billion steps for 10^5 sheets.

### Optimal

A start s is valid for end i if t[s] is the smallest of s..i and no sheet after s up to i is thicker than t[i]. The first condition holds exactly for the sheets on an increasing stack. The second means s lies after the last sheet thicker than t[i], found by a decreasing stack. Store on the first stack the running sum of ways[s - 1], search for the wall, and subtract two prefix sums. The newest sheet is added after counting, so one-sheet bundles never enter.

## Writing The Solution

Read the input, call `countBindings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paper-bundles-thin-top-thick-b-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the wrong strictness on either stack, which breaks equal sheets.

**One condition can live in a stack and the other can be a cut on that stack.**
