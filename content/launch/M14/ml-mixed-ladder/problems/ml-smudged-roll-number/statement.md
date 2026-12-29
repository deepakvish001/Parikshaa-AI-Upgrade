Read a smudged roll number from per-digit chances, using a weighted checksum rule.

**Write `read_roll(chance, weight, m, r)`.** `chance` `(n, 10)`: `chance[i][d]` is the chance of digit `d` (0 to 9) at place `i`; places are independent, so a number's chance is the product. `weight` `(n,)`: every issued roll number $d_1 d_2 \ldots d_n$ satisfies

$$(w_1 d_1 + w_2 d_2 + \ldots + w_n d_n) \bmod m = r$$

A number is **possible** if it obeys the rule and has chance above 0. It may start with 0 and always has `n` digits.

**Return three things:**

1. the `n` digits of the **likeliest possible number**;
2. the natural log of its chance;
3. how **sure** we are: its chance / the sum of the chances of **all** possible numbers.

Log chances differing by less than `0.000000001` count as equal; then the smaller number wins. If no number is possible, return `None`. Do not change the inputs.
