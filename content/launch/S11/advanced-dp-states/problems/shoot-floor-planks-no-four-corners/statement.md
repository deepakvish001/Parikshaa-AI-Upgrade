A floor has `h` rows and `w` columns of unit cells. A cell marked `#` stays bare. A cell marked `.` must be covered. The only tiles are planks of size `1 × 2`, along a row or along a column. Planks cover `.` cells only, do not overlap, and together cover every `.` cell.

**No corner point of the grid may be touched by four different planks**.

**Count the ways to lay the planks**, modulo `1000000007`. Two ways are different if some two cells share a plank in one way and not in the other.

Write the function `countFloors(h, w, floor)` (in Python and C: `count_floors`) that returns this count.
