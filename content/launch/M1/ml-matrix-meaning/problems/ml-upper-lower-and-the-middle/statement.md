Name the shape of a square table and give the product of its diagonal.

`A` is `n × n`. The **middle** is the places where row number equals column number. Return the **first** name that fits:

- `identity`: every middle number is 1 and all others are 0
- `diagonal`: all numbers outside the middle are 0
- `upper`: all numbers below the middle are 0
- `lower`: all numbers above the middle are 0
- `none`: nothing above fits

A number counts as 0 when it is at most $10^{-9}$ from 0, and as 1 when at most $10^{-9}$ from 1.

For the first four names also give

$$\text{size} = A_{11} \cdot A_{22} \cdot \ldots \cdot A_{nn}$$

which is how many times the table scales an area or volume (minus means flipped).

**Write `board_shape(A)`.** `A` is an `(n, n)` float array.

**Return the name and the size.** For `none` the size is `0.0`. Do not change `A`.
