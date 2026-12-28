A phone gives each new SMS an importance from 0 to 100 by looking at old messages that are close to it. A message is a row of `d` counts (digits, links, capital letters and so on). This time the number of old messages asked is not fixed: **every** old message within the distance `r` has a say.

For a new message $q$, let $N(q)$ be the old messages $x_i$ whose Euclidean distance is at most $r$:

$$\sqrt{\sum_{j=1}^{d} (x_{ij} - q_j)^2} \le r$$

A message at a distance of exactly $r$ is inside. The answer for $q$ is how many there are, and the mean of their importances $y_i$:

$$\hat y(q) = \frac{1}{|N(q)|} \sum_{i \in N(q)} y_i$$

If nobody is inside, the message is like nothing seen before: the count is `0` and the mean is reported as `-1`.

**Write `ask_within(X, y, Q, r)`.** `X` is an integer array of shape `(n, d)` with the old messages, `y` an integer array of length `n`, `Q` an integer array of shape `(m, d)` with the new messages, and `r` a whole number. Return two arrays of length `m`: the counts and the means. Do not change the inputs.

In the largest test there are 80 million pairs of a new and an old message. Do not hold a number for every pair in memory at the same time.
