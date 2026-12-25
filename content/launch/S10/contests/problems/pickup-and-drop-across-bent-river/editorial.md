## Problem

**Count the orders whose two points are on opposite banks of a bent river.**

```text
Input      Output
3          1
0 0
4 4
8 0
3
2 5 2 -1
6 0 4 1
1 1 7 1
```

The first order starts above the river and ends below it, so it needs a drone. The second stays south. The third has both points on the water line.

## Understand The Problem

- The river only moves east, so above every `x` there is exactly one height of the river.
- A point is north, south or on the river. Only the pair north and south counts.
- A point on a bend belongs to two pieces, and both give the same answer.

> **Note:** With coordinates up to a million the cross value is at most about 8 · 10^12. It needs 64 bits, but it is exact.

## Coming Up With The Solution

### Example 1: one sloping piece

Take the piece from (0, 0) to (6, 3) and the point (4, 3). The direction is (6, 3) and the vector to the point is (4, 3). The cross value is 6·3 − 3·4 = 6. It is positive, so the point is north. The point (4, 2) gives 0, so it is a jetty.

**Why this example?** No division is needed anywhere, even though the height of the river at x = 4 is a fraction for other slopes.

### Brute force

Try the pieces one by one for every point. With 30000 points and 20000 pieces that is hundreds of millions of steps.

### Optimal

Binary search the last river point whose `x` is not larger than the point's `x` (never the very last point). Take the cross product of the piece and the vector to the point. An order counts when the product of the two signs is negative.

## Writing The Solution

Read the input, call `droneOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pickup-and-drop-across-bent-ri-run]]

The time complexity is O(k + n log k) and the extra space is O(k + n).

Common mistake: computing the height of the river with floating numbers and then testing for equality. A point on the river can come out slightly off.

**To know a side, multiply; do not divide.**
