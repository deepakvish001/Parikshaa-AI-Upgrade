Make one vector for each review as a weighted average of its word vectors (common words count less), and score how close it is to a search vector.

The word with id $j$ has the vector $e_j$, row $j$ of `E`, and the share $f_j$, how much of all text it is. Its weight is

$$g_j = \frac{a}{a + f_j}$$

where $a > 0$ is given. The sums run over the real, known places of the review, and a word that comes twice counts twice:

$$v = \frac{\sum_j g_j e_j}{\sum_j g_j}$$

The reviews come as a table `ids` of shape `(n, L)`, with a table `mask` of the same shape:

- Where `mask` is 0 there is no word. The id there is `0` and means nothing.
- Where `mask` is 1 and the id is `-1`, the word is unknown. It is left out of both sums.
- A review with no known word gets the zero vector.

The closeness of a review to the search vector $q$ is the cosine

$$c = \frac{v \cdot q}{\|v\| \, \|q\|}$$

where $\|v\|$ is the length of $v$. If one of the two lengths is below `0.000000001`, the closeness is 0.

**Write `review_vectors(E, share, ids, mask, q, a)`.** `E` has shape `(V, d)`, `share` `(V,)` and `q` `(d,)`. Return two arrays: the closeness of each review, shape `(n,)`, and the vectors, shape `(n, d)`. Do not change the inputs.
