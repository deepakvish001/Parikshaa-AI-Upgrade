Multiply thousands of daily growth factors, when the result can be too big or small for a float.

**Write `curd_size(factors)`.** `factors` is a 1-D float array, one factor a day. The amount starts at exactly 1. Write the product as

$$f_1 \cdot f_2 \cdot \ldots \cdot f_n = m \cdot 10^{e}, \quad 1 \le m < 10$$

It can have more than 300 digits, or more than 300 zeros after the point.

**Return `m` as a float and `e` as a whole number** (may be negative).

- If any factor is 0, return `0.0` and `0`.
- If `m` rounded to 6 decimals is `10.000000`, return `1.0` and raise `e` by 1.

Do not change the input.
