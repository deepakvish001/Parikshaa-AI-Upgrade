Count the crop patches that lie completely on recorded farmland. You get two grids of the same size. In `record`, a `1` means the square is **recorded farmland**. In `crop`, a `1` means a **crop is growing** on the square. A `0` means it is not.

A **crop patch** is a group of crop squares joined by sides (up, down, left, right), taken as large as possible. Squares that touch only at a corner are not joined.

A patch is **clean** if **every one** of its squares is `1` in `record` at the same position. **Count the clean crop patches.**

Write the function `countInside(record, crop)` (in Python and C: `count_inside`) that returns this count. The shape of the farmland in `record` does not matter, only which squares are `1`. If there is no crop at all, return `0`.
