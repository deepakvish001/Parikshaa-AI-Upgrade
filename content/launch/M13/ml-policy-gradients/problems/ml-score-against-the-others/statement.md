Compute a policy-gradient loss for slogans, using as baseline the other slogans of the same stall.

**Write `slogan_lesson(logits, tokens, mask, group, reward)`.** Shapes: `(N, T, V)`, `(N, T)`, `(N, T)`, `(N,)`, `(N,)`. Slogan `i` belongs to stall `group[i]` with mark `reward[i]` ($R_i$); a stall's slogans need not be adjacent. `logits[i, t]` are `V` scores for place $t$; chances are their softmax. `tokens[i, t]` was written. Only places with `mask[i, t] = 1` count; elsewhere the token may be `-1`.

$$A_i = R_i - (\text{mean mark of the other slogans of its stall})$$

A stall with only one slogan is **left out**; that slogan's advantage is 0.

With $n_g$ slogans in stall $g$, $M_i$ the counted places of slogan $i$, and $G$ stalls not left out:

$$L = -\frac{1}{G} \sum_{g} \frac{1}{n_g} \sum_{i \in g} A_i \sum_{t \in M_i} \log p_{i,t}(\text{token}_{i,t})$$

So every stall weighs the same, and a slogan's log chances are summed, not averaged. Advantages are fixed: no gradient through them.

**Return the advantages, the loss, and the gradient of the loss by `logits`, `(N, T, V)`.** If every stall is left out, loss is 0 and the gradient all zeros. Do not change the inputs. Scores can be as large as 1000.
