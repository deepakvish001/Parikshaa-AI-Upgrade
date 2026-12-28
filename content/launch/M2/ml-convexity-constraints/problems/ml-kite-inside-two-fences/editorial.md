## Problem

**For each planned position find the nearest point of a box and the nearest point of a ball, and the length of both moves.**

```text
Input        Output
1            4.000000000 2.000000000 6.708203932
3 2 1 5.00   4.000000000 4.000000000 5.000000000
0.00 0.00    3.000000000 1.000000000 0.000000000
4.00 2.00    3.000000000 1.000000000 0.000000000
1.00 0.00    1.000000000 0.000000000 6.000000000
0.00 0.00    1.000000000 -5.000000000 1.000000000
7.00 8.00    12.708203932 6.000000000
3.00 1.00
1.00 -6.00
```

The first kite is 10 away from the hand and the string is 5, so it comes back half the way. In the box each coordinate stops at its own limit.

## Understand The Problem

- The two rules are used separately, both from the planned position.
- Allowed rows stay exactly where they are.
- The last line adds the moves over all copies, printed or not.

> **Note:** Training under limits often works like this: take a normal step, then go back to the nearest allowed point. Cutting a long gradient to a largest length is the same move on a ball around 0.

## Coming Up With The Solution

### Example 1: a flyer who does not stand at 0

Hand at (2, 1), string 2, kite at (2, 6). The offset is (0, 5) with the length 5. The factor is 2/5, so the new offset is (0, 2), the point (2, 3), and the move 3.

**Why this example?** Shortening the position (2, 6) itself would end at a wrong place, since the hand is not at 0.

### Brute force

Handle the rows one by one and search along the string by halving. Right, but a million rows in a Python loop take far too long.

### Optimal

The squared distance is a sum with one term a coordinate, and the box limits each coordinate alone, so each is clipped alone. For the ball the nearest point lies on the straight line to the centre. Take one length a row, make the factor `r / length` where the length is above `r`, else 1, and give it the shape `(n, 1)`.

## Writing The Solution

Read the input, call `bring_inside`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Computing the factor for every row. A kite at the hand has the length 0, and with a string of 0 this is 0/0.

**A box works coordinate by coordinate, a ball works row by row.**
