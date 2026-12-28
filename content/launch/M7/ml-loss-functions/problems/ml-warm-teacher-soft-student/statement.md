A small model for a phone learns from a big one. For every item the big model, the **teacher**, left a saved row of chances. A row like 0.70, 0.28, 0.02 says more than the label: the second answer was nearly right. Some saved chances are exactly 0.

The student gives logits $s$. Two losses are mixed.

**Hard loss.** The mean over the rows of $-\log p_y$, where $p$ is the softmax of $s$ and $y$ the label.

**Soft loss.** Both sides are first warmed with a temperature $T$. The student's warm chances $u$ are the softmax of $s / T$. The teacher's logits are gone, so its chances $c_j$ are warmed directly, and a chance of 0 stays 0:

$$v_j = \frac{c_j^{1/T}}{\sum_i c_i^{1/T}}$$

The soft loss is $T^2$ times the mean over the rows of the distance from $v$ to $u$ (its name is **KL divergence**), where a term with $v_j = 0$ counts as 0:

$$KL = \sum_j v_j \cdot \log \frac{v_j}{u_j}$$

$$\text{total} = (1 - \text{mix}) \cdot \text{hard} + \text{mix} \cdot \text{soft}$$

**Write `student_loss(logits, teacher, labels, heat, mix)`.** `logits` and `teacher` have the shape `(n, k)`, `heat` is $T$. Return four things: hard, soft, total, and an `(n, k)` array with the slope of `total` for each student logit. The factor $T^2$ belongs to the soft loss and its slope. Logits can be 1000 in size. Do not change the inputs.
