## Problem

**Find the cheapest heights on a circle of plots whose neighbours stay close.**

```text
Input      Output
4          7
2 6 9 13
4 4 4 4
```

The old heights form a ramp that is fine for three joints but breaks the joint from 13 back to 2. The cheapest repair costs 7.

## Understand The Problem

- `g_i` limits the difference between plot `i` and the next one; `g_n` is for plot `n` and plot `1`.
- A limit of 0 forces two plots to be equal.
- Every new height lies between the smallest and largest old height in some best plan.

> **Note:** A plan always exists: give all plots the same height.

## Coming Up With The Solution

### Example 1: three plots with no step allowed

Heights 4 4 9 and all limits 0. All plots get one height t, costing |t-4| + |t-4| + |t-9|. The best is t = 4 with cost 5.

**Why this example?** The closing joint forces the same decision on both ends.

### Brute force

Try every height of plot 1 and fill a table over all heights for the rest. With a million heights this is hopeless.

### Optimal

Once h_1 = t is fixed, the circle is a line. Keep the cost as two heaps of corner points. Fixing plot 1 means n copies of t on each side, a wall steeper than anything added later. Each step widens the allowed difference, so left corners move left and right corners move right by g, then add |x - a_i|. At the end, pick the best height within g_n of t and evaluate. The whole problem is convex in all heights, so the minimum over the other heights is convex in t. Binary search compares t and t+1.

## Writing The Solution

Read the input, call `ringCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-field-around-the-well-run]]

The time complexity is O(n log n log V) and the extra space is O(n).

Common mistake: assuming plot 1 keeps its old height, or forgetting that the last plot must also be near the first one.

**To open a circle, fix one value and search over it, but first check that the result is convex.**
