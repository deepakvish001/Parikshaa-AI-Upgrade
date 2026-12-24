A hill village has `n` fields, numbered `1` to `n`. Water starts at field `1`. Every other field `i` gets its water from field `i / 2` (rounded down), called its **feeder**.

Water cannot climb. So a field must **not be higher** than its feeder. The same height is fine.

**Find the smallest field number that is higher than its feeder. If there is no such field, the answer is `0`.**

Write the function `firstHighField(height)` (in Python and C: `first_high_field`) that returns this number.
