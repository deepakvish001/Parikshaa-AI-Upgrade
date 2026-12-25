For Diwali, Kavya makes a rangoli on a floor marked in unit squares. She colours **exactly `k` squares**. The coloured squares must form **one piece**: from any coloured square you can reach any other by steps between coloured squares that share a side.

Then she lays gold lace on every side of a coloured square that does **not** touch another coloured square. She has lace of **exactly `p`** units, and all of it must be used.

**Choose the `k` squares, or say that it cannot be done.** Any valid choice is accepted.

Write the function `rangoliShape(k, p)` (in Python and C: `rangoli_shape`) that returns the squares as pairs `(row, column)`, or an empty list (in C: `0`) when it cannot be done.
