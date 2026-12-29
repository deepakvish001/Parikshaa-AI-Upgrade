Wo distillation loss aur uske slopes nikaalo jisse chhota model (**student**) bade model (**teacher**) se seekhta hai.

**`student_loss(logits, teacher, labels, heat, mix)` likho.**

- `logits`: shape `(n, k)`, student ke logits $s$.
- `teacher`: shape `(n, k)`, teacher ke saved chances $c_j$. Kuch bilkul 0 hain.
- `labels`: har row ka label $y$.
- `heat`: temperature $T$.
- `mix`: soft loss ka hissa.

**Hard loss.** $-\log p_y$ ka rows par mean, jahan $p$, $s$ ka softmax hai.

**Soft loss.** Dono sides ko warm karo. Student ke warm chances $u$, $s / T$ ka softmax hain. Teacher ke chances seedhe warm hote hain, aur 0, 0 hi rehta hai:

$$v_j = \frac{c_j^{1/T}}{\sum_i c_i^{1/T}}$$

Soft loss, **KL divergence** ($v$ se $u$ ki doori) ke rows par mean ka $T^2$ guna hai, jahan $v_j = 0$ wala term 0 gina jaata hai:

$$KL = \sum_j v_j \cdot \log \frac{v_j}{u_j}$$

$$\text{total} = (1 - \text{mix}) \cdot \text{hard} + \text{mix} \cdot \text{soft}$$

**Return karo** hard, soft, total, aur ek `(n, k)` array jisme har student logit ke liye `total` ka slope ho. Factor $T^2$ soft loss aur uske slope ka hissa hai. Logits size mein 1000 ho sakte hain. Inputs ko mat badalna.
