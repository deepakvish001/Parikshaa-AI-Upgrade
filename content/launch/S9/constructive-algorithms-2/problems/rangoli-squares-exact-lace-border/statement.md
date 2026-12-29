**Choose exactly `k` unit squares that form one piece with a border of exactly `p`, or say that it cannot be done.** Any valid choice is accepted.

- **One piece** means that from any chosen square you can reach any other by steps between chosen squares that share a side.
- The border is every side of a chosen square that does **not** touch another chosen square. Its length must be **exactly `p`** units.

Write the function `rangoliShape(k, p)` (in Python and C: `rangoli_shape`) that returns the squares as pairs `(row, column)`, or an empty list (in C: `0`) when it cannot be done.
