Order panels of heights `1, 2, ..., n` in a row so that the strips have total length exactly `S`, or say that there is none.

- There is one panel of each height, placed in any order.
- Each joint between two neighbouring panels gets a strip as tall as the **shorter** of the two. So there are `n−1` strips.
- The strips must total **exactly `S`**, no more and no less.

Any such order is accepted.

Write the function `jointStrips(n, S)` (in Python and C: `joint_strips`). **Return the panel heights from left to right, or an empty list (in C: `NULL`) if no order works.**
