A lab writes a tiny model that comments on cricket balls, one word after another. Its attention step was checked by hand with one head. Then the number of heads went up to 4 and the comments turned to nonsense.

**What `attend` is meant to do.** `x` has shape `(T, D)`: `T` words with `D` numbers each. `wq`, `wk`, `wv`, `wo` have shape `(D, D)`. `heads` is the number of heads $H$, and it divides $D$; let $d = D / H$.

**1.** $Q = x W_q$, $K = x W_k$, $V = x W_v$, each of shape `(T, D)`.

**2.** Head $h$, counted from 0, owns the columns $h d$ to $h d + d - 1$ of $Q$, $K$ and $V$. Call these pieces $Q_h$, $K_h$, $V_h$, each of shape `(T, d)`.

**3.** In every head word $i$ looks only at the words $j \le i$, itself included, with the scores

$$s_{i,j} = \frac{Q_h[i] \cdot K_h[j]}{\sqrt{d}}$$

**4.** The weights of word $i$ are the softmax of its scores over those $j$. The answer of head $h$ for word $i$ is the sum of the rows $V_h[j]$ times their weights: $d$ numbers.

**5.** Row $i$ of the joined table holds the answers for word $i$ of head 0, then head 1, and so on: $D$ numbers. The result is this `(T, D)` table times $W_o$.

**What is seen.** With one head every number is right. With more heads the shape is still right but the numbers are not. Changing the **last** word changes the result of an earlier word, which must never happen. Colleagues found one repair that ends this, and yet the numbers still did not agree.

The program runs. **Find everything that is wrong and repair `attend(x, wq, wk, wv, wo, heads)`.** Do not change the inputs. The rest of the program is right.
