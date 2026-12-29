**Find the bugs** in a multi-head attention step where each word may look only backwards. It was right with one head; with 4 heads it is wrong.

**`attend` should** work like this. `x` has shape `(T, D)`. `wq`, `wk`, `wv`, `wo` have shape `(D, D)`. `heads` is the number of heads $H$, which divides $D$; let $d = D / H$.

**1.** $Q = x W_q$, $K = x W_k$, $V = x W_v$, each `(T, D)`.

**2.** Head $h$, from 0, owns columns $h d$ to $h d + d - 1$ of $Q$, $K$, $V$: pieces $Q_h$, $K_h$, $V_h$, each `(T, d)`.

**3.** In every head word $i$ looks only at words $j \le i$, itself included, with scores

$$s_{i,j} = \frac{Q_h[i] \cdot K_h[j]}{\sqrt{d}}$$

**4.** The weights of word $i$ are the softmax of its scores over those $j$. The answer of head $h$ for word $i$ is the sum of rows $V_h[j]$ times their weights.

**5.** Row $i$ of the joined table holds word $i$'s answers of head 0, then head 1, and so on. The result is this `(T, D)` table times $W_o$.

**What is seen.** With one head every number is right. With more heads the shape is right but the numbers are not. Changing the **last** word changes an earlier word's result, which must never happen. One repair ended this, yet the numbers still did not agree.

**Find everything that is wrong and repair `attend(x, wq, wk, wv, wo, heads)`.** Do not change the inputs. The rest of the program is right.
