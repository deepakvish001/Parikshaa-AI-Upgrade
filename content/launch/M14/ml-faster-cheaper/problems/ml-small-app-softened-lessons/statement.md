A big model on the server sorts parcel photos into `c` kinds. A small model on the phone must learn from it. For a photo the big model gives `c` scores $v$ and the small one `c` scores $z$. Scores become chances with a softness $T$:

$$p_j = \frac{\exp(v_j / T)}{\sum_k \exp(v_k / T)} \qquad q_j = \frac{\exp(z_j / T)}{\sum_k \exp(z_k / T)}$$

Let $s$ be the small model's chances with softness `1`, and let $y$ be the true kind. With the natural log, the loss of one photo is

$$\ell = (1 - a) \cdot (-\log s_y) + a \cdot T^2 \cdot \sum_j p_j \log \frac{p_j}{q_j}$$

Some photos have **no true kind**, written as `-1`. For them the first part is `0`; the second part stays as it is, still times $a$. The loss $L$ is the mean of $\ell$ over **all** `n` photos.

**Write `lesson(Z, V, y, T, a)`.** `Z` and `V` are float arrays of shape `(n, c)`, the scores of the small and the big model; `y` is an integer array of length `n`; `T` and `a` are floats. Return $L$ and the array of shape `(n, c)` with the slope $\partial L / \partial Z_{ij}$ of the loss for each score of the small model.

Scores can be as large as `2000`, where $\exp$ overflows, yet the right answers are ordinary numbers. Where $p_j$ is so small that it counts as `0`, its term of the sum is `0`. Do not change the inputs. The program around your function reads the cases and prints the results.
