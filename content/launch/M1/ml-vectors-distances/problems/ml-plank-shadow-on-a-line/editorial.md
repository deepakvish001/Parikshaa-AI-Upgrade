## Problem

**For every nail find the closest place on a line and the distance to it.**

```text
Input        Output
2            4.000000 1.000000 4.000000
2 2          0.000000 1.000000 0.500000
1.00 1.00    3.600000 4.800000 8.000000
2.00 0.00
4.00 5.00
0.00 0.50
1 2
0.00 0.00
3.00 4.00
10.00 0.00
```

In case 2 the nail (10, 0) meets the arrow (3, 4): the dot products are 30 and 25, so t is 1.2, the foot is (3.6, 4.8) and the distance is 8.

## Understand The Problem

- The line has no ends, so t can be below 0 or above 1.
- The arrow only shows the direction; its length must not change the foot.
- An arrow of zeros leaves one single point.

> **Note:** The foot is often called the projection. Fitting a line to data later uses the same right angle, only with more arrows.

## Coming Up With The Solution

### Example 1: one nail, one line

Start (1, 0), arrow (0, 2), nail (4, 6). Nail minus start is (3, 6). The dot products are 12 and 4, so t = 3. The foot is (1, 6) and the distance is 3.

**Why this example?** The arrow has length 2, so forgetting to divide, or dividing by 2 only, gives a wrong foot.

### Brute force

The squared distance is a bowl in t. Three measured heights fix its lowest point. It works with exact fractions, but slowly and one nail at a time.

### Optimal

What is left must be at a right angle to the arrow, so (nail - start - t way) · way = 0. This gives t = (nail - start) · way / (way · way). For all nails together it is one matrix times vector product, and `t[:, None]` stretches the answer back into rows.

## Writing The Solution

Read the input, call `nails_to_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Dividing by the length of the arrow and not by its square. The arrow comes in twice: once in the dot product, once when you walk along it.

**Right angle first, then one division by `way · way`.**
