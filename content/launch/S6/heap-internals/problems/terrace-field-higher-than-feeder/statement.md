**Find the smallest field number that is higher than its feeder. If there is none, the answer is `0`.**

- There are `n` fields, numbered `1` to `n`. Water starts at field `1`.
- Every other field `i` gets water from field `i / 2` (rounded down), its **feeder**.
- A field must **not be higher** than its feeder. The same height is fine.

Write `firstHighField(height)` (in Python and C: `first_high_field`) that returns this number.
