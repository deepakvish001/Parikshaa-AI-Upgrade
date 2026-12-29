Find the best split of one leaf using the gradient and Hessian, as in boosted trees.

Every row has a slope $g_i$ and a bend $h_i > 0$. If a leaf adds $w$ to its rows' scores, its cost is about

$$\text{cost}(w) = G w + \frac{1}{2} (H + \lambda) w^2 + \gamma$$

$G$ and $H$ are the sums of $g_i$ and $h_i$ in the leaf, $\lambda$ is `lam`, $\gamma$ (`gamma`) the price of having a leaf. Every leaf uses the $w$ that makes its cost smallest. A **cut** takes a feature and threshold: a row goes left when its value is `<=` the threshold. The **gain** is the smallest cost of the one leaf minus the sum of the smallest costs of the two new leaves.

**Write `best_cut(X, g, h, lam, gamma, min_h)`.** `X` has shape `(n, d)`. **Return `(gain, feature, threshold, w_left, w_right)`** for the largest gain.

- A threshold is the middle between two different neighbouring values of the feature.
- A cut is allowed only if the sum of $h$ is at least `min_h` on both sides. Sums closer than `1e-9` count as equal.
- Gains closer than `1e-9` to the largest are equal: smallest feature, then smallest threshold.
- If no allowed cut has gain above `1e-9`, return gain 0, feature -1, threshold 0, and the best $w$ of the uncut leaf twice.

Do not change the inputs.
