## Problem

**Count the whole-number points that lie in a square and on the allowed side of every rule.**

```text
Input    Output
4 5      48
0 -1 0
1 1 6
0 1 4
-1 1 8
```

Column by column the counts are 4, then 5 seven times, then 4, 3 and 2, which add to 48.

## Understand The Problem

- A rule with `b > 0` says `y ≤ (c − a·x) / b`, a ceiling.
- A rule with `b < 0` is a floor, and a rule with `b = 0` only limits `x`.
- The site itself is one more floor and one more ceiling.

> **Note:** In a column with ceiling U and floor L the count is floor(U) − ceil(L) + 1, and it is never below 0 while L ≤ U.

## Coming Up With The Solution

### Example 1: two slanting rules

Take W = 10 with rules y ≤ x and x + y ≤ 4, and y ≥ 0. For x from 0 to 2 the ceiling is y = x, giving 1, 2 and 3 points. From x = 3 the ceiling is 4 − x, giving 2 and 1 points at x = 3 and 4. The total is 9.

**Why this example?** It shows one change of the ceiling line and columns that stop being possible.

### Brute force

Test every point, or walk over every column. With W = 10^9 there are 2 billion columns.

### Optimal

Turn each floor upside down, so both floors and ceilings become "keep the lowest line". Sort the lines by slope and keep a stack with the first whole x from which each line is the lowest. Walk both stacks together. In one piece, U(x) − L(x) is a straight line, so one division gives the columns where it is not negative. For those, the count is the width plus two sums of floor((p·x + q) / d), and the floor sum does each in logarithmic time.

## Writing The Solution

Read the input, call `countPegs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:count-marking-pegs-inside-setb-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the formula over columns where the floor is above the ceiling, or using division that rounds towards zero.

**Count points under lines by pieces of the envelope, not by columns.**
