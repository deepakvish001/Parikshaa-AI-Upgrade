Predict the price on days without a price, from days that have one. The true price moves along a **smooth curve that turns at most twice**, plus a little noise.

**Write `season_price(days, prices, new_days)`.** `days` and `prices` are 1-D arrays of the same length: the rows you learn from. `new_days` is a 1-D array of days without a price. **Return a 1-D array** with your price for each new day, in the same order. Do not change the inputs.

A day is a whole number, counted the way a spreadsheet counts dates: it may be 12, or it may be 45210. The same day may come several times in `days`. Every new day lies between the first and the last day of `days`.

**The bar:** your prices $p_i$ need not match digit by digit. The judge holds its own estimate $c_i$ of the smooth curve on the new days, made from the same rows. With $\bar{c}$ the mean of the $c_i$ of one case, you pass that case when

$$\sum_i (p_i - c_i)^2 \le 0.05 \cdot \sum_i (c_i - \bar{c})^2$$

So your miss must be at most 5% of the curve's own spread. Every case must pass. One straight line does not reach this bar.
