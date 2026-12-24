## Problem

**Find the most sacks on a trip from the top-left plot to the bottom-right plot, moving right or down.**

```text
Input   Output
2 3     11
1 5 2
4 1 3
```

Going right twice and then down loads 1, 5, 2 and 3, which is 11. The other two routes give 10 and 9.

## Understand The Problem

- `field` gives the sacks plot by plot, row by row.
- A trip visits exactly r + c − 1 plots.
- Sacks are never negative.

> **Note:** State: the plot (i, j). Transition: its sacks plus the larger of the best from above and from the left. Base case: the first plot.

## Coming Up With The Solution

### Example 1: a field of two rows and two columns

Let the rows be 3, 1 and 6, 2. The first row gives 3 and 4. In the second row, the left plot gets 3 + 6 = 9. The last plot gets 2 + max(4, 9) = 11.

**Why this example?** The first step to the right looks small, and the better route goes down first. It shows why both ways must be compared.

### Brute force

Recurse from the start and try both moves. The number of routes roughly doubles with every step, and a 300 by 300 field has far more routes than any computer can walk.

### Optimal

Many routes pass the same plot, and the best way to reach it is always the same, so store it once. Fill the plots in reading order; above and left are then ready. While filling a row, `best[j]` still holds the value from above and `best[j−1]` already holds the left one, so one row is enough.

## Writing The Solution

Read the input, call `mostSacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paddy-field-most-sacks-walk-run]]

The time complexity is O(r · c) and the extra space is O(c).

Common mistake: driving greedily to the fuller neighbour. A small plot can lead to a very rich one.

**In a right-or-down grid, every cell reads only from above and from the left.**
