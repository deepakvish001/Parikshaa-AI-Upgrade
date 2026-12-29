Repair a program that takes a batch in **pieces** and must give the loss and gradients of the **whole** batch. The network is

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

`X` `(n, d)`, `W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, k)`, `b2` `(k,)`. The ReLU has slope 0 at exactly 0. For a row with scores $s$ and right class $y$ (natural log):

$$\ell = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

A row with `y = -1` has no label: it is **ignored**. With $C$ all other rows of the **whole batch**:

$$L = \frac{1}{|C|} \sum_{i \in C} \ell_i + \frac{\lambda}{2} \left( \text{sum of squares of } W_1 + \text{sum of squares of } W_2 \right)$$

$\lambda$ is `lam`. If every row is ignored, the first part is 0.

`sizes` lists the rows of each piece, in row order. It only says how the work is cut: $L$ and its gradients do not depend on it.

With equal pieces and every row labelled the answers are right. Otherwise they are wrong, and sometimes `nan` appears.

**Repair `step_gradient(X, y, W1, b1, W2, b2, sizes, lam)`.** **Return $L$ and its gradients** `dW1`, `db1`, `dW2`, `db2`, each in the shape of its array. Do not change the inputs.
