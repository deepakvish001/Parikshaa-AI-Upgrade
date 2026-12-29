Train with a **momentum encoder** and a ring buffer of `Q` old keys (MoCo style).

Two models `(D, d)`: the trained **asker** $A$ and the **keeper** $B$, starting as a copy of $A$. Each of `S` steps has `left[s]`, `right[s]`, shape `(n, D)`, and does, in order:

1. **Read.** $u_b = \text{left}_b \, A$, $q_b = u_b / \|u_b\|$. Key $k_b$: $\text{right}_b \, B$ made unit.
2. **Loss**, against own key and all keys $r$ now in the ring (filled slots only, not other new keys), mean over `n` of

$$\ell_b = -\log \frac{e^{q_b \cdot k_b / T}}{e^{q_b \cdot k_b / T} + \sum_{r} e^{q_b \cdot r / T}}$$

3. **Learn.** With $p_b$ the share of its own key, $p_{br}$ of ring key $r$:

$$e_b = \frac{1}{T}\left(p_b k_b + \sum_{r} p_{br} r - k_b\right), \qquad G = \frac{1}{n} \sum_{b} \text{left}_b^{\top} \, \frac{e_b - (e_b \cdot q_b) \, q_b}{\|u_b\|}$$

and $A \leftarrow A - lr \cdot G$ ($\text{left}_b^{\top}$ a column, the fraction a row). No gradient into keys.
4. **Follow.** $B \leftarrow m \cdot B + (1 - m) \cdot A$, new $A$.
5. **Store.** The `n` new keys go in one by one in picture order; the very first key in slot 0, after slot `Q - 1` comes 0 again. They replace what was there. `n` may exceed `Q`.

A row shorter than `0.000000000001` before normalising becomes zeros; if that is $u_b$, the picture adds nothing to $G$ but still counts in `n`.

**Write `train_with_ring(A, left, right, Q, m, lr, T)`.** `left`, `right` `(S, n, D)`. Return the `S` losses, the final ring `(Q, d)` (zeros where never filled) and the slot the next key would go to. Do not change the inputs.
