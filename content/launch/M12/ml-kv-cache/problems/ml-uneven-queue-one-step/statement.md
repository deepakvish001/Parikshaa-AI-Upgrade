A server answers `b` chats at the same time (here simulated on the CPU). Their prompts have different lengths, and some answers end earlier than others. All chats share one cache that was reserved once: `K` and `V`, both of shape `(b, T, d)`. In row `r` only the first `lens[r]` slots hold real keys and values. **All other slots hold junk** from older chats.

In one step every active chat gets one new token, a vector of length `d`. For an active row $r$ with new vector $x_r$:

1. Compute the row vectors $q = x_r W_q$, $k = x_r W_k$, $v = x_r W_v$.
2. Write $k$ and $v$ into slot `lens[r]` of row $r$ of `K` and `V`, then raise `lens[r]` by 1.
3. Cut $q$, every key and every value into `h` heads: head 0 takes the first $d/h$ numbers, head 1 the next $d/h$, and so on. For head $c$, over the real slots $j$ of **this row** (the new one included):
   $$o^{(c)} = \sum_{j} a_j v_j^{(c)}, \quad a_j = \frac{\exp(q^{(c)} \cdot k_j^{(c)} / \sqrt{d/h})}{\sum_{l} \exp(q^{(c)} \cdot k_l^{(c)} / \sqrt{d/h})}$$
4. Join the `h` head outputs in order to one vector $o$ of length $d$. The output of the row is $o W_o$.

A row that is **not active** has stopped: its output is all zeros, and its part of `K`, `V` and `lens` stays as it is.

**Write `one_step(K, V, lens, active, x, Wq, Wk, Wv, Wo, h)`.** `lens` is an integer array and `active` a boolean array of length `b`; `x` has shape `(b, d)`; the four matrices have shape `(d, d)`. Change `K`, `V` and `lens` **in place** and return the outputs, shape `(b, d)`. An active row always has a free slot. Work on all rows together, without a loop over the batch.

The program around your function reads the cases, fills the cache with the prompts (the rest with junk), and calls your function step by step: row `r` has a prompt of `p` tokens and `g` new tokens, and it is active in the first `g` steps. A token number stands for a row of the table `E`. At the end it prints, for every row, its length and the sum of its outputs over all steps.
