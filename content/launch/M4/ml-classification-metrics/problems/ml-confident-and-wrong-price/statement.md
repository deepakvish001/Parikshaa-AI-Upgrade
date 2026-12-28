An app for cotton farmers near Akola does not say "pest" or "no pest". It gives a **chance** `p` from 0 to 1 that bollworm will come this week. Later the farmer writes down `y`: 1 if it came, 0 if not. How good were the chances? Two prices are common, and for both a smaller one is better.

The **Brier score** is the mean of the squared gaps over the $n$ rows:

$$\text{Brier} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

The **log loss** looks at the chance the app gave to what really happened. First each $p_i$ is clipped into the range from `eps` to `1 - eps`; call the result $c_i$. Let $q_i$ be $c_i$ when $y_i$ is 1, and $1 - c_i$ when $y_i$ is 0. With the natural logarithm:

$$\text{log loss} = \frac{1}{n} \sum_{i} -\log q_i$$

**Write `price_of_chances(prob, happened, eps)`.** `prob` is a 1-D float array and `happened` a 1-D array of 0 and 1. Return three things: the log loss, the Brier score (from the chances **before** clipping), and the index, from 0, of the row that costs the most log loss.

Two rows tie when their $q$ differ by less than `0.000000001`; then the **smallest** index wins. Do not change the inputs.

The program around your function reads the cases and prints the results.
