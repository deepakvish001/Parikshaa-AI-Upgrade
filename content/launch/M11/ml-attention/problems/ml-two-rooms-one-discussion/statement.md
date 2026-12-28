Two classrooms talk over a video call. Every **listener** in one room looks at all the **speakers** in the other room and mixes what they say. When there is no second room, the class listens to itself.

A batch holds `b` such calls. `listeners` has shape `(b, n, d)`: `n` rows of `d` numbers for each call. `speakers` has shape `(b, m, e)`, or is `None`: then the listeners are also the speakers, so `m = n` and `e = d`. Rows are words, and three matrices turn them into queries, keys and values:

$$Q = L \cdot W_Q \qquad K = S \cdot W_K \qquad V = S \cdot W_V$$

Here $L$ is one call's listeners and $S$ its speakers. `WQ` has shape `(d, k)`, `WK` has `(e, k)` and `WV` has `(e, v)`. The score of listener $i$ for speaker $j$, and the output for listener $i$, are

$$s_{ij} = \frac{Q_i \cdot K_j}{\sqrt{k}} \qquad O_i = \sum_{j} \frac{\exp(s_{ij})}{\sum_{r} \exp(s_{ir})} V_j$$

Both sums go only over the **real** speakers of that call. `lengths` is an integer array of shape `(b,)`: in call `c`, only the first `lengths[c]` speaker rows are real, the others are blank filling and must get weight 0.

**Write `listen(listeners, speakers, WQ, WK, WV, lengths)`.** Return the outputs, a float array of shape `(b, n, v)`. Every one of the `n` listener rows gets an output, even a row that is blank as a speaker when the class listens to itself. Do not change the inputs.

The program around your function reads the cases and prints the results.
