A traffic camera sends only a few pictures at a time, but learning from pairs of views works better with many **strangers** to compare with. So the answers for older pictures are kept in a ring of `Q` slots and used again. For this to work the model that makes them must change slowly.

There are two models, each one a table of shape `(D, d)`. The **asker** $A$ is trained. The **keeper** $B$ starts as a copy of $A$ and follows it slowly. In each of `S` steps come `n` pictures, each in two views, `left[s]` and `right[s]`, both of shape `(n, D)`. One step does this, in this order:

**1. Read.** For picture `b`, $u_b = \text{left}_b \, A$ and $q_b = u_b / \|u_b\|$. Its **key** $k_b$ is $\text{right}_b \, B$ made unit length in the same way.

**2. Loss.** Compare $q_b$ with its own key and with all keys $r$ now in the ring (only filled slots, and not the other new keys). The loss of the step is the mean of $\ell_b$ over the `n` pictures, with the natural log:

$$\ell_b = -\log \frac{e^{q_b \cdot k_b / T}}{e^{q_b \cdot k_b / T} + \sum_{r} e^{q_b \cdot r / T}}$$

**3. Learn.** Let $p_b$ be the share of its own key (the fraction above) and $p_{br}$ the share of the ring key $r$. Then

$$e_b = \frac{1}{T}\left(p_b k_b + \sum_{r} p_{br} r - k_b\right), \qquad G = \frac{1}{n} \sum_{b} \text{left}_b^{\top} \, \frac{e_b - (e_b \cdot q_b) \, q_b}{\|u_b\|}$$

and $A \leftarrow A - lr \cdot G$. Here $\text{left}_b^{\top}$ is a column of `D` numbers and the fraction a row of `d` numbers. No gradient goes into the keys.

**4. Follow.** $B \leftarrow m \cdot B + (1 - m) \cdot A$, with the new $A$.

**5. Store.** The `n` new keys go into the ring one after another, in the order of the pictures. The first key of all goes into slot 0, each next one into the next slot, and after slot `Q - 1` comes slot 0 again. A key replaces what was there. `n` can be larger than `Q`.

A row shorter than `0.000000000001` before it is made unit length becomes a row of zeros; if that happens to $u_b$, picture `b` adds nothing to $G$ but still counts in `n`.

**Write `train_with_ring(A, left, right, Q, m, lr, T)`.** `left` and `right` have shape `(S, n, D)`. Return the `S` losses, the ring at the end as an array of shape `(Q, d)` with zeros in slots never filled, and the slot where the next key would go. Do not change the inputs.
