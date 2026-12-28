A model that writes the next word must not look at words that come later. And when several texts of different length go through it together, the short ones are filled up with **blanks**, places that hold no word. Nobody may listen to a blank.

Here a batch has `B` texts and every text takes `T` places. The blanks stand **in front**: text `b` has `lengths[b]` real words, and they fill its **last** `lengths[b]` places. All places before them are blanks.

Every place `i` has a query, a key and a value, as in any attention. The score of place `i` for place `j` is

$$s_{ij} = \frac{\sum_{k=1}^{d} Q_{ik} \cdot K_{jk}}{\sqrt{d}}$$

A real place `i` may listen to place `j` only when both rules hold:

- **no peeking** (the causal mask): $j \le i$, so itself and earlier places;
- **no blanks** (the padding mask): place `j` is a real word.

Its weights are the softmax over the allowed places only. They add to 1, and all other places get exactly 0:

$$O_i = \sum_{j\ \text{allowed}} w_{ij} \cdot V_j$$

The output of a blank place is all zeros.

**Write `careful_batch(Q, K, V, lengths)`.** `Q` and `K` have shape `(B, T, d)` and `V` has shape `(B, T, m)`, all float64: first the text, then the place, then the numbers. `lengths` has shape `(B,)`, whole numbers from 1 to `T`. Return the outputs, shape `(B, T, m)`. The blanks are not zeros in the input: they hold left-over numbers, some of them huge, and none of these may change any output. Do not change the inputs.

The program around your function reads the cases and prints the results.
