A deep network works like a building: each token climbs through $L$ layers, and after every layer it has a new **hidden state**. Easy tokens are clear long before the top. So after each layer we ask the same output matrix for an answer, and a token that is sure enough leaves there.

`H` has shape `(L, n, d)`: `H[l, i]` is the hidden state of token `i` after layer `l + 1`. `W` has shape `(d, V)`. The scores of token $i$ after a layer are $z = H_{l,i} \cdot W$, and the chance of word $j$ is

$$p_j = \frac{\exp(z_j)}{\sum_{m} \exp(z_m)}$$

- A token **leaves** after the first layer whose largest chance is **at least** `line`.
- A token that is never that sure leaves after the last layer.
- Its **answer** is the word with the largest score at the layer where it leaves; on a tie, the smallest word number.

**Write `leave_early(H, W, line)`.** Return two floats: the mean number of layers used by the `n` tokens (leaving after the first layer counts as 1), and the share of tokens whose answer is the same word that the last layer gives, from 0 to 1. Scores can be in the thousands, so `exp` of a raw score may overflow. Do not change the inputs.

All hidden states are given, so nothing is really saved here: we only measure what early exit would do.
