A small language model writes slogans for the stalls of a school fair. For one stall it writes several slogans, and children give each slogan a mark. A mark of 7 may be great for a dull stall and poor for a popular one. So a slogan is compared with the **other** slogans of the **same** stall.

Slogan `i` was written for stall `group[i]` and got the mark `reward[i]`, called $R_i$. The slogans of one stall need not stand next to each other. Let $n_g$ be the number of slogans of stall $g$. The advantage of a slogan is

$$A_i = R_i - (\text{mean mark of the other slogans of its stall})$$

A stall with only one slogan has no others: it is **left out**, and its slogan has the advantage 0.

A slogan is a row of `T` tokens. For place $t$ the model gave `V` scores `logits[i, t]`; the chances are their softmax. The token that was written is `tokens[i, t]`. Only places with `mask[i, t] = 1` count. Elsewhere the token may be `-1` and has no meaning. Let $M_i$ be the places of slogan $i$ that count. With $G$ the number of stalls that are not left out, the loss is

$$L = -\frac{1}{G} \sum_{g} \frac{1}{n_g} \sum_{i \in g} A_i \sum_{t \in M_i} \log p_{i,t}(\text{token}_{i,t})$$

So every stall weighs the same, and a slogan's log chances are added up, not averaged. The advantages are fixed numbers: no slope goes through them.

**Write `slogan_lesson(logits, tokens, mask, group, reward)`.** The shapes are `(N, T, V)`, `(N, T)`, `(N, T)`, `(N,)` and `(N,)`. Return three things: the advantages, the loss, and the gradient of the loss with respect to `logits`, with the shape `(N, T, V)`. If every stall is left out, the loss is 0 and the gradient is all zeros. Do not change the inputs. The scores can be as large as 1000.

The program around your function reads the cases and prints the results.
