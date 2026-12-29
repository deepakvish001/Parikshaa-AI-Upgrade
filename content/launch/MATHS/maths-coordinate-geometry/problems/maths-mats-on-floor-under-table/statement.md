Two mats `A` and `B` lie on the floor, with a table `T` above. Seen from above, all three are rectangles with sides parallel to the walls. **Find the area of floor that is covered by at least one mat and is not under the table.**

- A rectangle is `x1 y1 x2 y2`: bottom left corner `(x1, y1)`, top right corner `(x2, y2)`.
- The mats may overlap. A patch under both mats counts once.
- There are `t` such rooms.

Write the function `visibleArea(a, b, table)` (in Python and C: `visible_area`), where each argument is one rectangle; it returns the area for one room.
