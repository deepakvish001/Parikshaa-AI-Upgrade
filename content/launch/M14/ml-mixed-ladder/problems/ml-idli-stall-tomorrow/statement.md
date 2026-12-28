A station stall writes down how many plates of idli it sold on each open day. The owner wants a number for **tomorrow**, and a recent day should tell her more than an old one.

Open day $i$ has the day number $d_i$ and the sale $y_i$. The last open day $d_n$ is today. Every row counts with a share that **halves each time the row is $H$ days older**:

$$w_i = \left(\frac{1}{2}\right)^{(d_n - d_i) / H}$$

Now draw the line $p + q d$ whose total $\sum_{i} w_i (y_i - p - q d_i)^2$ is the smallest possible.

**Write `tomorrow_sale(days, sales, half)`.** `days` and `sales` are 1-D float arrays, and `days` rises strictly; closed days are simply missing. Return three numbers:

1. the height of the line on day $d_n + 1$;
2. its slope $q$ (plates a day);
3. the usual miss, $\sqrt{\sum_i w_i r_i^2 / \sum_i w_i}$, where $r_i = y_i - p - q d_i$.

With only one row, take the slope as 0 and let the line pass through that row. Day numbers may be as large as $10^8$. Do not change the inputs.
