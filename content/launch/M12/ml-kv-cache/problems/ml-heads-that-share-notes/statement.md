An attention layer has `H` **query heads**, each with rows of `h` numbers. In the usual layer every query head has its own keys and values, and all of them must be kept for every token. To keep less, the query heads can **share**: there are only `G` key-value heads, and `H` is a multiple of `G`.

The query heads are numbered `0` to `H - 1`. The first `H / G` of them use key-value head 0, the next `H / G` use key-value head 1, and so on. With `H = 6` and `G = 2`, query heads 0, 1, 2 use key-value head 0, and heads 3, 4, 5 use key-value head 1.

The token rows are `X`, of shape `(n, d)`. The weights are `Wq` of shape `(d, H*h)`, and `Wk` and `Wv` of shape `(d, G*h)`. In `X @ Wq` the first `h` columns belong to query head 0, the next `h` to query head 1, and so on; `X @ Wk` and `X @ Wv` are split in the same way among the key-value heads.

Only the **last** token asks. Query head `a`, with its query $q$ and the keys $k_j$ and values $v_j$ of its key-value head, gives

$$o_a = \sum_{j=0}^{n-1} w_j v_j, \qquad w_j = \frac{\exp(q \cdot k_j / \sqrt{h})}{\sum_{l=0}^{n-1} \exp(q \cdot k_l / \sqrt{h})}$$

**Write `last_token_heads(X, Wq, Wk, Wv, H, G)`.** Return two things:

1. `out`: an array of shape `(H, h)`, row `a` being $o_a$. There is no mixing matrix after it.
2. `kept`: how many numbers this layer must keep for **one** token, keys and values together.

Scores can be larger than 1000, and the answer must still be a proper number. `n` can be 20000, so a Python loop over the tokens is too slow. Do not change the inputs. The program around your function reads the cases and prints the results.
