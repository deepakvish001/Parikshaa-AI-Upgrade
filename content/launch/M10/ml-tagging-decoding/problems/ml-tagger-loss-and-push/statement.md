Listeners send song requests to a radio station as short messages, and a tagger marks each word as singer, film or other. To train it, you need one loss for a **whole line of tags**, and the push it gives to every score.

A row with $L$ real words and tags $y_1, \dots, y_L$ has the score

$$S(y) = \sum_{t=1}^{L} \text{emit}_{t, y_t} + \sum_{t=2}^{L} \text{trans}_{y_{t-1}, y_t}$$

There are no start or stop scores. With $Z$ the sum of $e^{S(y')}$ over all $K^L$ taggings $y'$ of that row, the row costs $\log Z - S(y)$ for its true tags $y$ (natural log). The loss of the batch is

$$\text{loss} = \frac{\text{sum of the costs of all rows}}{\text{number of real words in the batch}}$$

**Write `loss_and_push(emit, trans, tags, lengths)`.** `emit` has shape `(B, T, K)`, `trans` has shape `(K, K)` (row: the earlier tag, column: the next tag), `tags` has shape `(B, T)` and `lengths` has shape `(B,)`. In row `b` only the first `lengths[b]` places are real. After them `tags` holds `-1` and `emit` holds junk that must change nothing.

Return the loss, the gradient of the loss for `emit`, shape `(B, T, K)` with 0 on the padding, and the gradient for `trans`, shape `(K, K)`. Do not change the inputs. The program around your function reads the cases and prints the results.
