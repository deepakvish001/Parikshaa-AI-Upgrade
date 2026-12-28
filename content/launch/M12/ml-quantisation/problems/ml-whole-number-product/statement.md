A small chip multiplies matrices with whole numbers only. A real number is stored as a code from -128 to 127, and the code that means 0 is the **zero point**. So the chip should add up products of the form (code - zero point). For `A` with `n` rows and `k` columns, and `B` with `k` rows and `m` columns:

$$acc_{ij} = bias_j + \sum_{p} (A_{ip} - z_a)(B_{pj} - z_b)$$

The fast part of the chip knows only the raw product $A \cdot B$ of the codes. So the sum is opened into parts, and everything else becomes two small lists:

$$acc_{ij} = (A \cdot B)_{ij} + row_i + col_j$$

- $row_i = -z_b \cdot \sum_p A_{ip}$ depends only on row `i` of `A`;
- $col_j$ holds **all the rest**: the part with $z_a$, the part with both zero points, and $bias_j$. It does not depend on `A`, so it can be worked out before `A` arrives.

Then `acc` is brought back to a code. The scale is a whole number `mult` divided by $2^{shift}$, and `zo` is the zero point of the answer:

$$Q_{ij} = zo + \lfloor \frac{acc_{ij} \cdot mult + 2^{shift-1}}{2^{shift}} \rfloor$$

Here $\lfloor x \rfloor$ is the largest whole number that is not above x, for negative x too. At the end, a value of `Q` below -128 becomes -128 and one above 127 becomes 127.

**Write `whole_product(A, B, za, zb, bias, mult, shift, zo)`.** It returns `row` (length `n`), `col` (length `m`) and `Q` (`n` by `m`). `A` and `B` come as `int8` arrays and `bias` as an `int32` array; the other values are Python ints. All answers must be exact. Do not change the inputs.
