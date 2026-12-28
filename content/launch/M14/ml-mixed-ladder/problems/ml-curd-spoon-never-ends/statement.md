A family makes new curd every evening from one spoon of the old curd. They have done so for years. Each day the living part of the curd becomes `factor` times what it was the day before. On the first morning it is exactly 1.

After thousands of days the amount can have more than 300 digits, or more than 300 zeros after the point. A usual float cannot hold it. So write it in two pieces:

$$f_1 \cdot f_2 \cdot \ldots \cdot f_n = m \cdot 10^{e}, \quad 1 \le m < 10$$

**Write `curd_size(factors)`.** `factors` is a 1-D float array with one factor a day. Return `m` as a float and `e` as a whole number, which may be negative.

- If any factor is 0, nothing is left: return `0.0` and `0`.
- If `m` rounded to 6 decimals is `10.000000`, return `1.0` and raise `e` by 1.

Do not change the input. The program around your function reads the cases and prints the results.
