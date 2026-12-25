## Problem

**Find the longest walk over side-by-side plots where each step goes to a strictly taller crop.**

```text
Input   Output
2 3     6
1 2 3
9 5 4
```

The heights 1, 2, 3, 4, 5, 9 form one snake through all six plots, so the answer is 6.

## Understand The Problem

- A walk may start anywhere and may turn in any of the four directions.
- Equal heights cannot be stepped between, so no walk can return to a plot.

> **Note:** Because heights only rise, the best walk from a plot is fixed and never depends on the past.

## Coming Up With The Solution

### Example 1: a small square

Take a 2 by 2 field with rows 4, 3 and 1, 2. From 4 nothing is taller, so it is 1. From 3 we reach 4, so 2. From 2 we reach 3, so 3. From 1 we reach 2, so 4.

**Why this example?** It shows that each plot's answer builds on answers of taller plots.

### Brute force

Follow every walk from every plot with no memory. On a field that rises to the right and down, the number of walks grows like the ways of choosing paths across 100 by 100 plots, which is far too many.

### Optimal

Let the value of a plot be the longest walk starting there. It is 1 plus the largest value of its taller neighbours. Compute it by depth first search and store it, so each plot is solved once and each pair of neighbours is looked at twice. The depth is at most 10000. An interviewer may ask for a version without recursion: sort plots by height and fill them from tallest to shortest.

## Writing The Solution

Read the input, call `longestClimb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-rising-path-farm-plots-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: Allowing equal heights, which makes cycles. Another slip is moving greedily to the lowest taller neighbour.

**When steps only go upward, remember the best result of each cell.**
