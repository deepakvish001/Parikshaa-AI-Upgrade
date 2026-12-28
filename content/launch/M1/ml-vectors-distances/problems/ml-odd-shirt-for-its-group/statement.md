A tailor sews shirts in a few sizes and measures `d` things on each: chest, sleeve, collar and so on. Long sleeves with a wide chest are normal. Long sleeves with a narrow chest are not. So a plain distance from the usual shirt is not fair: it does not know which measures grow together.

A square table $M$ with `d` rows and `d` columns holds this knowledge. It is the inverse of the covariance matrix, and it is **given**: you do not work it out. For a shirt with measures $x$ whose size has the usual measures $c$ (its centre), the **oddness** is

$$\text{odd}(x) = \sqrt{\sum_{i} \sum_{j} (x_i - c_i) \cdot M_{ij} \cdot (x_j - c_j)}$$

where $i$ and $j$ both run over the measures. When $M$ has 1 on the diagonal and 0 elsewhere, this is the plain distance.

**Write `odd_shirt(shirts, size, centres, m)`.** `shirts` has shape `(n, d)`. `size` is a 1-D integer array: shirt `r` belongs to the size `size[r]`, and its centre is that row of `centres`, which has shape `(g, d)`. `m` is the table, shape `(d, d)`, the same for all sizes. Return the row number of the oddest shirt (counted from 0) and the 1-D array of all `n` oddness values. Shirts whose oddness is within `0.000000001` of the largest count as equally odd: take the **smallest** row number of them. Do not change the inputs.

`n` can be 20000. A table with `n` rows and `n` columns would need more than 3 GB, and the judge gives 256 MB.

The program around your function reads the cases and prints the results. If you changed an input, it also prints the line `the inputs were changed`, and the answer is wrong.
