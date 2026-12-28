Think of a train ticket: each station further costs the same amount more. Attention can treat distance in this way. A head takes a fixed fare off the score for **every seat** between the looking word and the word it looks at. Nothing is learned; each head only has its own fare, called its **slope**.

A text has `n` words on the seats `0` to `n - 1`. Only the **last `m`** words are looking, so row `i` of the scores belongs to seat `q = n - m + i`. A word may look at itself and at the words before it, never at a later one. For head `h` with slope `c_h`:

$$A_{h,i,j} = S_{h,i,j} - c_h \cdot (q - j) \quad \text{for } j \le q$$

A softmax over these allowed seats gives the weights (exponentials divided by their sum); every seat `j > q` has weight exactly 0.

**The slopes.** Let `H` be the number of heads and `p` the largest power of two with `p ≤ H`.

- The heads `1` to `p` have the slopes, for `i = 1, 2, ..., p` in this order,

$$2^{-8i/p}$$

- If heads are left over, they take the slopes, for `i = 1, 2, ..., H - p` in this order,

$$2^{-8(2i-1)/(2p)}$$

With `H = 2` the slopes are 1/16 and 1/256; with `H = 3` a third head with slope 1/4 joins them.

**Write `fading_weights(S)`.** `S` is float64 of shape `(H, m, n)` with `m ≤ n`. Return the weights, shape `(H, m, n)`. Scores can be as large as 1000 or as small as -1000. The scores of forbidden seats can be anything and must not matter. Do not change `S`.

The program around your function reads the cases and prints the weights.
