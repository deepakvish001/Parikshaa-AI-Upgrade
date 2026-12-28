A chat goes on all day, but the memory for old tokens does not grow. So the model keeps only two groups of tokens: the **first `s`** tokens of the chat, for ever, and the **latest `w`** tokens. Everything in between is forgotten.

Token $i$ has a query $q_i$, a key $k_i$ (both of length $d$) and a value $v_i$ (length $m$). The tokens come one at a time. For each new token do three things, in this order:

1. **Add** its key and value to the memory.
2. **Evict**: if the memory now holds more than `s + w` tokens, remove the oldest one that is not among the first `s` tokens of the chat.
3. **Attend**: with $M$ the tokens now in memory (the new one is always among them), the output is

$$o_i = \sum_{j \in M} a_j v_j, \quad a_j = \frac{\exp(q_i \cdot k_j / \sqrt{d})}{\sum_{l \in M} \exp(q_i \cdot k_l / \sqrt{d})}$$

**Write `windowed_outputs(Q, K, V, s, w)`.** `Q` and `K` have shape `(n, d)` and `V` has shape `(n, m)`, one row a token. Return the outputs as an array of shape `(n, m)`. Do not change the inputs. The scores can be large, so a plain `exp` may overflow.

The program around your function reads the cases and prints the results.
