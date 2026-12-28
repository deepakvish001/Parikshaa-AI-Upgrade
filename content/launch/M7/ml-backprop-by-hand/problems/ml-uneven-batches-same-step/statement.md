Charulata's sweet shop in Bikaner checks its trays with a small network. The batch is too big for her old computer, so the program takes the rows in **pieces**, one after the other. The program in the editor is meant to do this, but it is broken.

`X` has shape `(n, d)`, one row per tray. The network is

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

with `W1` of shape `(d, h)`, `b1` of shape `(h,)`, `W2` of shape `(h, k)` and `b2` of shape `(k,)`. The maximum is the ReLU; its slope at exactly 0 is 0. For one tray with the scores $s$ and the right class $y$ the loss is

$$\ell = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

with the natural log. A tray with `y = -1` has no label yet: it is **ignored** and has no loss. Let $C$ be the set of all other trays in the **whole batch** and $|C|$ their number. The loss of the step is

$$L = \frac{1}{|C|} \sum_{i \in C} \ell_i + \frac{\lambda}{2} \left( \text{sum of squares of } W_1 + \text{sum of squares of } W_2 \right)$$

The second part is a penalty on large weights; $\lambda$ is the number `lam`. If every tray is ignored, the first part is 0.

`sizes` lists how many rows each piece has, in the order of the rows. It only says how the work is cut: $L$ and its gradients do not depend on it.

What Charulata sees: with pieces of one size and a label on every tray, the answers are right. On other days they are wrong, and sometimes `nan` appears.

**Repair `step_gradient(X, y, W1, b1, W2, b2, sizes, lam)`.** Return $L$ and its gradients `dW1`, `db1`, `dW2`, `db2`, each in the shape of its own array. Do not change the inputs.

The program around your function reads the cases and prints the results.
