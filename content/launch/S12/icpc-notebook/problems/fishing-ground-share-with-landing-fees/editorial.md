## Problem

**Find the area of the sea whose cheapest harbour is one of ours.**

```text
Input     Output
6 2 3     8.000000000
1 1 0 1
3 1 0 1
5 1 0 0
```

With no fees each point goes to the nearest harbour. Our harbours at x = 1 and 3 beat the rival at x = 5 exactly for x below 4, so the area is 4 times 2.

## Understand The Problem

- The cost is the squared distance plus the fee, not the distance itself.
- The regions of different harbours never overlap, so their areas can be added.
- A large fee can leave a harbour with no water at all, even the water around it.

> **Note:** The square is what keeps the borders straight.

## Coming Up With The Solution

### Example 1: one border moved by a fee

Take a sea 12 wide and 1 high, our harbour at x = 0 and a rival at x = 10 with fee 20. A point at x prefers us when x squared is at most (x - 10) squared plus 20. That gives 20x at most 120, so x at most 6 and the area is 6.

**Why this example?** It shows that a fee slides the border without tilting it.

### Brute force

Sampling many points gives only a rough area. Testing every crossing of two border lines against all lines is exact, but too slow for 300 harbours.

### Optimal

Point p prefers i over j when `|p - i|^2 + f_i ≤ |p - j|^2 + f_j`. Both sides hold `|p|^2`, which cancels and leaves `2(j - i)·p ≤ |j|^2 + f_j - |i|^2 - f_i`. So the region of harbour i is the rectangle cut by n - 1 half-planes. Keep it as a convex polygon, clip it by one line at a time, and take its area with the shoelace formula. Do this for each of our harbours and add.

## Writing The Solution

Read the input, call `coopArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fishing-ground-share-with-land-run]]

The time complexity is O(n^2 · k), k is the number of corners of a region and the extra space is O(n).

Common mistake: cutting the region of one of our harbours only by rival harbours. Then water between two of ours is counted twice.

**A squared distance with an added weight still gives straight borders.**
