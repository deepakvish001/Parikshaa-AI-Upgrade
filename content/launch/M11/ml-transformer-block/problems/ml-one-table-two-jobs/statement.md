Many language models keep only **one** table of word vectors `E`, with one row of `d` numbers for each of `V` words. The table does two jobs. At the start, a word number picks its row. At the end, the model's vector is compared with **every** row, and that gives each word a score. This sharing is called **weight tying**, and it saves a second table as large as the first.

We shrink the rest of the model to one matrix `A`. For place `i`, which reads word `ids[i]` and must guess word `target[i]`:

$$h_i = E_{\text{ids}_i}\, A, \qquad s_i = h_i\, E^\top, \qquad p_i = \text{softmax}(s_i)$$

Here $h_i$ is a row of `d` numbers and $s_i$ a row of `V` scores. The loss is the mean over all `n` places, with the natural log:

$$L = -\frac{1}{n} \sum_{i} \log p_{i,\,\text{target}_i}$$

To train the table we need its gradient $\partial L / \partial E$: for every number of `E`, how fast `L` grows when that one number grows and `A` stays as it is. The number is changed in the table itself, so it changes everywhere the table is used.

**Write `table_gradient(E, A, ids, target)`.** `E` is a float array of shape `(V, d)`, `A` a float array of shape `(d, d)`, `ids` and `target` are whole-number arrays of shape `(n,)`. The same word may stand in them many times. Return the loss and the gradient, an array of shape `(V, d)`. Scores can be far larger than 1000 in size. Do not change the inputs.

The program around your function reads the cases and prints the results.
