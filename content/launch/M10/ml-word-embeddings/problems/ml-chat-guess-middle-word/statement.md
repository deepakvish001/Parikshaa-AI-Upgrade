A keyboard learns from chats. One word of a message is hidden, and a small model guesses it from the words around it. You write the loss of a batch and the slopes that training needs.

The model has two tables of shape `(V, d)`, where `V` is the number of words. Row $j$ of `A` is the vector $a_j$ of word $j$ as a neighbour. Row $k$ of `B` is the vector $b_k$ of word $k$ as an answer.

For one example with the neighbours $j_1, \dots, j_c$ and the hidden word $y$:

$$h = \frac{1}{c} \sum_{i=1}^{c} a_{j_i} \qquad s_k = h \cdot b_k \qquad p_k = \frac{\exp(s_k)}{\sum_m \exp(s_m)}$$

$h$ is the average of the neighbours, $s_k$ the score of word $k$, and $p_k$ its chance. The sum over $m$ runs over all `V` words. A neighbour that comes twice counts twice. The loss of the example is $-\log p_y$ with the natural logarithm.

The batch comes as `ids` and `mask` of shape `(n, L)` and `y` of shape `(n,)`. Where `mask` is 0 there is no neighbour; the id there is `0` and means nothing. **An example with no neighbour at all is left out**: it adds nothing, and it is not counted.

The batch loss $J$ is the average loss of the examples that count. If none counts, $J$ and all slopes are 0.

**Write `middle_word_step(A, B, ids, mask, y)`.** Return three things: $J$, the table of slopes $\frac{\partial J}{\partial A}$ and the table of slopes $\frac{\partial J}{\partial B}$, both of shape `(V, d)`. The scores can be as large as some thousands, and the result must still be right. Do not change the inputs.
