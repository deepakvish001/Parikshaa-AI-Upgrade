## Problem

**Cut the strip into `k` sections so that raising each to its running maximum needs the least soil.**

```text
Input         Output
6 2           4
5 2 4 9 1 3
```

Cutting after plot 4 leaves the low plot 5 at the start of its own section. Only plots 2 and 3 need soil, 3 and 1 units.

## Understand The Problem

- The running maximum starts again at every section.
- Soil on a plot is its raised height minus its old height.
- Exactly `k` sections are needed.

> **Note:** Heights need not be sorted in any way.

## Coming Up With The Solution

### Example 1: one tall plot in the middle

Take heights 2, 6, 3, 4 as one section. The raised heights are 2, 6, 6, 6, so the soil is 3 plus 2, which is 5. Cutting after plot 2 gives 2, 6 and 3, 4, which need none.

**Why this example?** A tall plot makes every later plot of its section pay for it.

### Brute force

For every layer and start, walk right with the running maximum. This is about 160 million steps at the largest size.

### Optimal

Adding a plot to the left of a section can only raise later maxima. So the extra plots on the right cost a longer section at least as much as a shorter one, and the best last cut never moves back. Divide and conquer then works on every layer. For the cost, jump from a start plot to the next plot that is at least as high, and so on. Each jump covers a flat stretch of the running maximum. Store for every start the sum of this whole chain. A section ends somewhere after its highest plot, which lies on the chain. So subtract the chain from that plot, add its height times the remaining length, and remove the ground itself.

## Writing The Solution

Read the input, call `leastSoil`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paddy-strip-terraces-fill-down-run]]

The time complexity is O(k · n log n) and the extra space is O(n log n).

Common mistake: Carrying the running maximum across a cut, or multiplying heights and lengths in 32 bits.

**Running maxima are chains of next-higher positions, so their sums can be prepared once.**
