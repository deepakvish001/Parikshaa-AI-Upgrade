A loan desk adds one more small tree to its model. For every old loan it knows two numbers: the **slope** $g_i$ of the loss at the present score, and its **bend** $h_i$, which is always above 0. If a leaf adds the number $w$ to the score of all its loans, the cost of that leaf is close to

$$\text{cost}(w) = G w + \frac{1}{2} (H + \lambda) w^2 + \gamma$$

Here $G$ is the sum of $g_i$ and $H$ the sum of $h_i$ over the loans in the leaf, $\lambda$ (`lam`) keeps $w$ small, and $\gamma$ (`gamma`) is the fixed price of having a leaf. Every leaf uses the $w$ that makes its own cost the smallest.

Now all loans sit in one leaf. A **cut** takes one feature and a threshold: a loan goes left when its value is `<=` the threshold, else right. The **gain** of a cut is the smallest cost of the one leaf minus the sum of the smallest costs of the two new leaves.

**Write `best_cut(X, g, h, lam, gamma, min_h)`.** `X` has shape `(n, d)`. Return `(gain, feature, threshold, w_left, w_right)` for the cut with the largest gain.

- A threshold is the middle between two different neighbouring values of the feature.
- A cut is allowed only if the sum of $h$ is at least `min_h` on both sides. Sums closer than `1e-9` count as equal.
- Gains closer than `1e-9` to the largest count as equal: take the smallest feature, then the smallest threshold.
- If no allowed cut has a gain above `1e-9`, return gain 0, feature -1, threshold 0, and the best $w$ of the uncut leaf twice.

Do not change the inputs. The program around your function reads the cases and prints the results.
