## Problem

**Make the heights never rise from plot 1 to plot n with the smallest total cost.**

```text
Input   Output
3       5
5 3 8
4 4 4
1 1 1
```

Raising costs 4 a cm and cutting only 1, so plot 3 is cut from 8 down to 3. That is 5 cm, and the cost is 5.

## Understand The Problem

- `up_i` is the price of 1 cm of soil added to plot i, `down_i` the price of 1 cm cut.
- The final heights may be equal to each other.
- If the heights already never rise, the answer is 0.

> **Note:** The plots do not cost the same, so you cannot treat them as equal votes. A median trick is not enough.

## Coming Up With The Solution

### Example 1: two plots that rise

Take heights 2 and 6, with up costs 1 and 1 and down costs 4 and 4. Both plots must end at some height h. Raising plot 1 to h costs h - 2, and cutting plot 2 to h costs 4 · (6 - h). The sum falls as h grows, so h = 6 and the cost is 4.

**Why this example?** The cheap side moves. This is exactly what the weights decide.

### Brute force

For each plot try every height and keep the best cost when the earlier plots are not lower. That needs n times the range of heights, about 5 · 10^10 steps here.

### Optimal

Let f(h) be the cheapest cost for the first i plots when plot i is at least h high. It is convex, non-decreasing and made of straight pieces, so the heights where its slope goes up, and by how much, describe it fully. Plot i adds a cost that falls with slope `down` below a_i and rises with slope `up` above it: a kink of weight up + down at a_i, with slope -down on the far left. Taking the minimum over all heights at least h removes this falling part: strip weight down from the lowest points. Each unit stripped at height b costs a_i - b. A min-heap gives the lowest point, and a point can be taken partly.

## Writing The Solution

Read the input, call `levelCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:terrace-plots-fill-or-cut-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking a whole point when only part of its weight is needed, or keeping only the previous height and never raising earlier plots.

**Convex piecewise linear cost is just a bag of breakpoints with weights.**
