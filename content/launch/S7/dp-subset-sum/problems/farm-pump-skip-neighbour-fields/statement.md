Pick non-neighbouring fields whose water adds up as close to `t` as possible without going over.

There are `n` fields in a row, and field `i` needs `w[i]` hundred litres. A field is either watered fully or left dry. Two **neighbouring** fields cannot both be watered. The pump can give at most `t` hundred litres.

**Return the largest total water you can use without going over `t`.**

Write the function `mostWater(n, t, w)` (in Python and C: `most_water`) that returns it.
