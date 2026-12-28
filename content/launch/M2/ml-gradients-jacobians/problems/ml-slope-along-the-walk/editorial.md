## Problem

**For each point and walk, find the rise for one unit of distance along the walk, and the largest such rise that any direction has there.**

```text
Input   Output
1       5.200000 6.324555
3 2     5.200000 6.324555
6 2     0.000000 6.324555
6 2
6 2
3 4
30 40
-1 3
```

The walks (3, 4) and (30, 40) rise 26 and 260 over lengths 5 and 50, so both give 5.2.

## Understand The Problem

- Only the direction of a walk matters, not its length.
- A negative slope means the walk starts downhill.
- The steepest slope is never negative and never smaller than the slope along the walk.

> **Note:** Training a model uses the same fact with the sign turned: the loss falls fastest in the direction opposite to the gradient.

## Coming Up With The Solution

### Example 1: a path beside a tank

Gradient (1, −2), walk (−3, 4). The rise is 1·(−3) + (−2)·4 = −11 and the length is 5, so the slope is −2.2. The steepest slope is √5, about 2.236, so this walk is almost the fastest way down.

**Why this example?** It has a downhill walk and a length that is easy to check by hand.

### Brute force

Loop over the rows and over the axes, adding products and squares. The work is the same, but Python does each of the 40,000 small sums on its own.

### Optimal

The rise of a small step is the sum of slope times step over the axes, a dot product. Multiply the two tables and add along each row, then divide by the length of each walk. Skip the rows whose length is 0 and leave 0 there. The dot product with a direction of length 1 is largest when it points along the gradient, and its value is then the length of the gradient.

## Writing The Solution

Read the input, call `walk_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) and the extra space is O(n).

Common mistake: Using the walk as it comes. The answer then grows with the walk, and two people going the same way get different slopes.

**Make the direction one unit long, then take the dot product.**
