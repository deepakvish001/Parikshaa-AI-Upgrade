Repair `many_readers(x, wq, wk, wv, wo, heads)`, multi-head attention. It never crashes and is correct with one head, but wrong with two or more: with `wo` as identity, changing only head 1's columns also changed the output of head 0. There may be more than one fault; `softmax` is right.

**What it should do.** `x` `(n, d)`, matrices `(d, d)`, `heads` divides `d`.

$$Q = X W_q, \quad K = X W_k, \quad V = X W_v$$

Each head owns $s = d / \text{heads}$ columns: head 0 columns 0 to $s-1$ of $Q$, $K$, $V$, head 1 the next $s$, and so on. A head uses only its own $Q_h$, $K_h$, $V_h$:

$$O_h = \text{softmax}\left(\frac{Q_h K_h^{\top}}{\sqrt{s}}\right) V_h$$

softmax turns each row into positive shares adding to 1; every word may look at every word. Put $O_0, O_1, \ldots$ side by side in order into an `(n, d)` table $O$. The answer is $O W_o$.

**Return the `(n, d)` answer.** Do not change the inputs.
