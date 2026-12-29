Predict the **chance** that each new fruit lot will spoil, from readings full of missing values.

**Write `spoil_chance(train, label, fresh)`.** `train` is an `(n, d)` float array with `nan` for a missing reading, `label` holds `n` values 0 or 1, meaning `1` spoiled and `0` fine. `fresh` `(m, d)` is the same kind. Return `m` chances from 0 to 1. Do not change the inputs.

About the data:

- In many columns a third or more of the readings are missing, hardly any lot has a full row, and a column may be completely empty.
- The clerk says: "Sometimes the meter was busy. Sometimes I looked at the fruit and did not bother. Sometimes the reading looked odd and I left it out." Nobody knows which column is which.
- Filling with column means and training a sound model gave poor chances, and more data did not help.

A chance $p$ is first moved into $[0.001,\ 0.999]$. With truth $y$ and natural log:

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log (1 - p_i) \right)$$

**The bar: the mean of $L$ over the cases of a file is at most `0.38`.** Saying 0.5 for every lot costs about 0.69. Any method is allowed; your output need not match the one shown. Every case is another store with its own columns and clerk.
