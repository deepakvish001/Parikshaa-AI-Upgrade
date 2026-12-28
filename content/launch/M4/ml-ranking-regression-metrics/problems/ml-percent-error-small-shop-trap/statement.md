A biscuit maker in Indore guesses how many packets each shop will sell each day. A miss of 5 packets is nothing for a shop that sells 500, but a lot for one that sells 4. So misses are often given in percent. For one shop, $y_j$ is the true sale of day $j$ and $p_j$ the guess.

**MAPE** is the mean percent miss. A day with $y_j = 0$ has no percent, so it is **left out**. With $m$ days that have $y_j > 0$:

$$\text{MAPE} = \frac{100}{m} \sum_{j:\ y_j > 0} \frac{|p_j - y_j|}{y_j}$$

**WAPE** is the whole miss as a percent of the whole sale. It uses **every** day, also those with a true sale of 0:

$$\text{WAPE} = 100 \cdot \frac{\sum_{j} |p_j - y_j|}{\sum_{j} y_j}$$

**Write `percent_errors(truth, guess)`.** Both are integer matrices with one row a shop and one column a day. Return three 1-D arrays with one value a shop: the MAPE, the **number of days left out** of it, and the WAPE. A shop that sold nothing on all days gets `-1` for both percents. Do not change the inputs.

The program around your function reads the cases and prints the results.
