## Problem

**For a range of hours and a start, find the parcels at the end and the parcels returned.**

```text
Input      Output
4 10 4     9 3
6 7 -4 3   3 0
2 1 4 0    3 0
2 3 4 1
1 2 -4
2 1 4 0
```

With shelf 10 and hours 6, 7, -4, 3, the shelf goes 6, then 10 with 3 returned, then 6, then 9.

## Understand The Problem

- The shelf never goes below 0 or above `c`.
- Only parcels that do not fit are returned; a postman at an empty shelf takes nothing.
- A request of type 2 does not change the hours.

> **Note:** The end value alone is a well known clamped shift. The returns need one more observation.

## Coming Up With The Solution

### Example 1: a tiny shelf

Take `c = 3` and the hours 2, 2, -4. From 0 the shelf goes 2, 3 (1 returned), 0. From 2 it goes 3 (1 returned), 3 (2 returned), 0. So the returns are 1 from x = 0, 2 from x = 1 and 3 from x = 2: base 1, growing after x = 0.

**Why this example?** It shows that returns grow by at most one for each extra starting parcel.

### Brute force

Run the hours for every request. With 50000 hours and 25000 requests this is more than a billion steps.

### Optimal

Compare starts x and x+1. They stay one apart until a wall joins them: at the top one extra parcel is returned, at the bottom nothing is. So returns are `base + max(0, x - t)`. A block stores shift, low, high, base and t. To join two blocks, compute the result for x = 0 and x = c. Keep blocks in a segment tree and apply the few blocks of a range from left to right.

## Writing The Solution

Read the input, call `shelfReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-office-shelf-parcels-retu-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: computing returns from the total sum of the hours, which counts parcels the postman never took.

**When a function of x grows with slope 0 then 1, its two end values describe it fully.**
