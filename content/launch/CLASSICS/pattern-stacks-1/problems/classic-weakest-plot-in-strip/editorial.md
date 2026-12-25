## Problem

**For every width, find the largest smallest value that a strip of that width can have.**

```text
Input       Output
5           6 5 4 3 2
3 6 5 4 2
```

For width 4 the strip 3 6 5 4 has driest plot 3, and the other strip 6 5 4 2 has only 2. So the score is 3.

## Understand The Problem

- A strip is a run of plots side by side.
- Its score is its driest plot.
- The answer has one number for each width, so `n` numbers.

> **Note:** A score never grows when the width grows, because a wider strip holds a narrower one inside it.

## Coming Up With The Solution

### Example 1: two damp ends

Take 1, 7, 7, 2. Plot with 1 is the driest in all 4 plots, so width 4 gets 1. The plot with 2 is the driest in 7 7 2, so width 3 gets 2. A 7 is the driest in 7 7, so width 2 gets 7. Width 1 first gets nothing, and takes 7 from width 2.

**Why this example?** It shows a width that no plot fills by itself, so the last pass is needed.

### Brute force

Take every start and every end, keeping the smallest value on the way. For 100000 plots this is about 5 billion strips, far too slow.

### Optimal

Ask each plot: what is the widest strip where I am the driest? It reaches to the nearest drier plot on each side. Keep a stack of plots with rising moisture. When a plot that is not wetter comes, pop the top: its right wall is the new plot and its left wall is the new top. Write its moisture at that width. Then go from width n down to 1 and give each width the larger of its own value and the next one.

## Writing The Solution

Read the input, call `bestStrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-weakest-plot-in-strip-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Forgetting the last pass, or filling only the empty widths. A width can have its own small value while a wider strip does better.

**Turn "best minimum of every window" into "widest window of every minimum".**
