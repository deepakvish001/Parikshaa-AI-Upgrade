Compute the distillation loss that trains a small model (**student**) from a big one (**teacher**), and its slopes.

**Write `student_loss(logits, teacher, labels, heat, mix)`.**

- `logits`: shape `(n, k)`, the student's logits $s$.
- `teacher`: shape `(n, k)`, the teacher's saved chances $c_j$. Some are exactly 0.
- `labels`: the label $y$ of each row.
- `heat`: the temperature $T$.
- `mix`: the share of the soft loss.

**Hard loss.** The mean over rows of $-\log p_y$, where $p$ is the softmax of $s$.

**Soft loss.** Warm both sides. The student's warm chances $u$ are the softmax of $s / T$. The teacher's chances are warmed directly, and a 0 stays 0:

$$v_j = \frac{c_j^{1/T}}{\sum_i c_i^{1/T}}$$

The soft loss is $T^2$ times the mean over rows of the **KL divergence** (a distance from $v$ to $u$), where a term with $v_j = 0$ counts as 0:

$$KL = \sum_j v_j \cdot \log \frac{v_j}{u_j}$$

$$\text{total} = (1 - \text{mix}) \cdot \text{hard} + \text{mix} \cdot \text{soft}$$

**Return** hard, soft, total, and an `(n, k)` array with the slope of `total` for each student logit. The factor $T^2$ belongs to the soft loss and its slope. Logits can be 1000 in size. Do not change the inputs.
