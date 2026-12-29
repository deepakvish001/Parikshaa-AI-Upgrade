Return log loss, Brier score and the row that contributes the most log loss.

`p` is the predicted chance; `y` is 1 if it happened and 0 if not. Count rows from 0, so the first is row 0, then 1, and so on. Smaller is better for both:

$$\text{Brier} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

For log loss clip each $p_i$ to `eps` .. `1 - eps`, giving $c_i$. Let $q_i = c_i$ if $y_i = 1$, else $1 - c_i$:

$$\text{log loss} = \frac{1}{n} \sum_{i} -\log q_i$$

**Write `price_of_chances(prob, happened, eps)`.** `prob` is a 1-D float array, `happened` a 1-D array of 0 and 1.

**Return the log loss, the Brier score (unclipped `p`) and the index (from 0) of the costliest row.** Rows whose $q$ differ by less than `0.000000001` tie: **smallest** index. Do not change the inputs.

The surrounding program reads the cases and prints the results.
