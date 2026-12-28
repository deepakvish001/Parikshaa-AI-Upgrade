A tagger marks the words of a station announcement as place, number or other. The team does not want only the best tagging. For every word it wants to know **how sure** the model is of each tag.

A line has $T$ words and there are $K$ tags. One tagging $y_1, \dots, y_T$ of the whole line has the score

$$S(y) = \text{start}_{y_1} + \sum_{t=1}^{T} \text{emit}_{t, y_t} + \sum_{t=2}^{T} \text{trans}_{y_{t-1}, y_t} + \text{stop}_{y_T}$$

Every one of the $K^T$ taggings is possible, and its chance is $e^{S(y)} / Z$, where $Z$ is the sum of $e^{S(y)}$ over all taggings.

**Write `tag_chances(start, stop, trans, emit)`.** `start` and `stop` have shape `(K,)`, `trans` has shape `(K, K)` (row: the earlier tag, column: the next tag) and `emit` has shape `(T, K)`. Return $\log Z$ (natural log) and an array of shape `(T, K)`: at place `t, k` the total chance of all taggings that give tag `k` to word `t`.

Scores may be as large as 500 and lines may be long, so $e^{S(y)}$ itself does not fit in a float. Do not change the inputs. The program around your function reads the cases and prints the results.
