A village officer has two maps of the same area, both grids of the same size. In the map `record`, a `1` means the square is **recorded farmland**. In the map `crop`, a `1` means a **crop is growing** on the square this season. A `0` means it is not.

A **crop patch** is a group of crop squares joined by sides (up, down, left, right), taken as large as possible. Squares that touch only at a corner are not joined.

A patch is **clean** if **every one** of its squares is also recorded farmland, that is, `1` in `record` at the same position. **Count the clean crop patches.**

Write the function `countInside(record, crop)` (in Python and C: `count_inside`) that returns this count. The shape of the farmland in `record` does not matter, only which squares are `1`. If there is no crop at all, return `0`.
