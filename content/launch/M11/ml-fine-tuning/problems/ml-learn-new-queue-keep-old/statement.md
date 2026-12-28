A help desk has a small linear model that guesses how many minutes a ticket takes. It was trained on the refund queue. Now it must learn the delivery queue, and if it is trained only on the new tickets, it forgets the old ones.

`w0` holds the `d` old weights. `X_old` has shape `(m, d)` and `X_new` has shape `(n, d)`: one ticket in each row. `y_old` and `y_new` are the true minutes. For weights $w$ the loss on a queue of $n$ tickets is

$$L(w) = \frac{1}{2n} \sum_{i=1}^{n} (x_i^\top w - y_i)^2$$

Call it $L_{\text{new}}$ on the new tickets and $L_{\text{old}}$ on the old ones (with $m$ in place of $n$). The **importance** of weight $j$ says how much the old queue used it:

$$F_j = \frac{1}{m} \sum_{i=1}^{m} X_{\text{old}}[i, j]^2$$

For a strength $\lambda$, the new weights $w_\lambda$ are the ones that make this smallest:

$$J(w) = L_{\text{new}}(w) + \frac{\lambda}{2} \sum_{j=1}^{d} F_j \, (w_j - w0_j)^2$$

**Write `learn_and_keep(w0, X_old, y_old, X_new, y_new, strengths, room)`** and return four things in this order:

1. $L_{\text{new}}(w_\lambda)$ for every strength, in the given order;
2. $L_{\text{old}}(w_\lambda)$ for every strength, in the given order;
3. the pick: the **smallest** strength for which $L_{\text{old}}(w_\lambda) \le L_{\text{old}}(w0) + \text{room}$. Give its place in `strengths`, counted from 1, or `0` if no strength fits;
4. the weights $w_\lambda$ of the picked strength, or `w0` if the pick is `0`.

The strengths are all different and come in any order. Do not change the inputs.
