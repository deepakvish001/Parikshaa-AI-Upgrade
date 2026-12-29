Fit a line through past sales, weighting recent days more, and forecast tomorrow.

**Write `tomorrow_sale(days, sales, half)`.** `days` and `sales` are 1-D float arrays; `days` rises strictly (closed days are missing). Open day $i$ has number $d_i$, sale $y_i$; $d_n$ is today. A row's weight **halves each `half` = $H$ days of age**:

$$w_i = \left(\frac{1}{2}\right)^{(d_n - d_i) / H}$$

Fit the line $p + q d$ minimising $\sum_{i} w_i (y_i - p - q d_i)^2$.

**Return three numbers:**

1. the line's height on day $d_n + 1$;
2. its slope $q$ (plates a day);
3. the usual miss $\sqrt{\sum_i w_i r_i^2 / \sum_i w_i}$, with $r_i = y_i - p - q d_i$.

With one row, take slope 0 through that row. Day numbers may be as large as $10^8$. Do not change the inputs.
