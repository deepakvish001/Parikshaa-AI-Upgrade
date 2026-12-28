You collect flat rents from several brokers. Some give honest numbers, some push them up. You give each broker a **trust** from 0 to 100, and every row from that broker counts that much.

The predicted rent of row $i$ is $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$, and the weights are chosen to make this sum smallest:

$$\sum_i c_i \, (y_i - \hat{y}_i)^2$$

Here $y_i$ is the rent in the row, $x_{ij}$ is its feature $j$, and $c_i$ is the trust of the row's broker. Trust 2 has the effect of writing the row twice, and trust 0 the effect of leaving it out. A trust such as 0.25 is allowed too.

**Write `trusted_fit(X, y, broker, trust)`.** `X` has shape `(n, d)` and has no column of ones. `y` has shape `(n,)`. `broker` holds for each row a broker number from 0 to `b - 1`, and `trust` has shape `(b,)`. Return two arrays:

- the `d + 1` weights, $w_0$ first;
- for each broker the **plain average** of $y_i - \hat{y}_i$ over all rows of that broker. This includes brokers with trust 0: it shows how far they push the rent. A broker without rows gets `0`.

Do not change the inputs. The rows with trust above 0 always decide the weights in exactly one way.
