## Problem

**For each plan, fix one reach at a level and find the least work to make the levels non-decreasing.**

```text
Input   Output
3 2     5
4 2 6   2
3 9
3 6
```

In plan 1 reach 3 reads 9. The first two reaches, 4 and 2, need 2 units to stop falling, and reach 3 moves 3, so the work is 5. In plan 2 reach 3 keeps 6, so only the 2 units are needed.

## Understand The Problem

- A plan is a pair `(k, x)`: reach k must end at exactly x.
- Plans do not affect each other.
- Work is the number of cm moved, summed over all reaches.

> **Note:** Fixing one reach cuts the canal into two separate problems. The left side must stay at most x and the right side at least x.

## Coming Up With The Solution

### Example 1: a pin in the middle of a falling canal

Take levels 7, 5, 3 and pin reach 2 at 4. Left of it, reach 1 must be at most 4, so it costs 3. Right of it, reach 3 must be at least 4, so it costs 1. Reach 2 moves from 5 to 4 for 1. The total is 5.

**Why this example?** Both sides have to move because of the pin, and neither side knows about the other.

### Brute force

For every plan run a table over reaches and all levels. That is q times n times 10^6 steps, hopeless.

### Optimal

Let P(x) be the cheapest work for the reaches before k with all levels at most x. The slope-trick pass keeps a max-heap of the points where the slope changes. Its minimum is kept in one variable, and P(x) = best + the sum of (b - x) over points b greater than x. So the whole function is available at step k, before reach k is added. Store the same points in a Fenwick tree of counts and sums, and answer every plan with that k. Negating and reversing the canal turns "at least x" into "at most -x", so one routine serves both sides.

## Writing The Solution

Read the input, call `pinnedCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-gauge-pinned-reach-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: keeping only the minimum of each side, or reading the heap after reach k was already added.

**A slope-trick heap is the whole function, not only its minimum.**
