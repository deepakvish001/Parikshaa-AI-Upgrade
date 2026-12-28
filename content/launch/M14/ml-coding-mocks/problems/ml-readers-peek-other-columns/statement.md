**Interviewer:** "This is my attention with several heads. The shapes are right and it never crashes. With one head every number is right. With two or more heads the numbers are wrong, and I cannot see why. Please repair it."

This is what it **should** do. A sentence has `n` words, each a row of `d` numbers in $X$. First

$$Q = X W_q, \quad K = X W_k, \quad V = X W_v$$

There are `heads` heads and each owns $s = d / \text{heads}$ columns: head 0 owns columns 0 to $s-1$ of $Q$, $K$ and $V$, head 1 owns the next $s$ columns, and so on. A head uses only its own columns $Q_h$, $K_h$, $V_h$ and computes

$$O_h = \text{softmax}\left(\frac{Q_h K_h^{\top}}{\sqrt{s}}\right) V_h$$

where softmax turns each row into positive shares that add up to 1. Every word may look at every word. The tables $O_0, O_1, \ldots$ are put side by side, in that order, to give an `(n, d)` table $O$. The answer is $O W_o$.

"One more thing I saw. I took two heads and made $W_o$ the identity matrix, so the first half of the output columns is made by head 0 alone. Then I changed one word only in the columns of head 1. The first half of the output changed too."

**Repair `many_readers(x, wq, wk, wv, wo, heads)`.** `x` has shape `(n, d)`, the four matrices have shape `(d, d)`, and `heads` divides `d`. Return the `(n, d)` answer. Do not change the inputs. The ready function `softmax` is right.

The starter holds the whole broken program. There may be more than one fault.
