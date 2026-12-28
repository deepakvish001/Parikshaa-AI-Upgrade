A tool marks each word of a film subtitle. To judge a word it should know what came before **and** what comes after. So two readers walk over each row: one from left to right, one from right to left. Each has its own weights `(W, U, b)` and starts with a state of zeros. One step of a reader is

$$h = \tanh(x W + h_{prev} U + b)$$

Row `i` has `lengths[i]` real words at the front; the places after them are padding with leftover numbers. The left-to-right reader starts at the row's first word. The right-to-left reader starts at the row's **own last real word**. Neither may be touched by padding.

**Write `both_ways(X, lengths, ahead, back, V)`.** `X` has shape `(N, T, D)`. `ahead` holds `W (D, F)`, `U (F, F)`, `b (F,)` of the left-to-right reader. `back` holds `W (D, B)`, `U (B, B)`, `b (B,)` of the other. For the word at place `t`, join the two states made **at that word**, first `ahead` ($F$ numbers), then `back` ($B$ numbers), and multiply by `V` of shape `(F+B, K)`:

$$s_t = [h^{ahead}_t,\ h^{back}_t] \cdot V$$

Return the scores, shape `(N, T, K)`, with **zeros at padding**. A length may be 0. Do not change the inputs. Loop over places if you like, but not over rows.
