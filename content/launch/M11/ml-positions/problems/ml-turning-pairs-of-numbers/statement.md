There is a way to tell attention where a word stands without adding anything to its vector: **turn** the vector. A word on seat 0 stays as it is, and every seat further turns it a little more.

A vector `x` has `d` numbers, `d` even. Cut it into neighbouring pairs: columns 0 and 1, columns 2 and 3, and so on. Pair `k` is a point on a sheet of paper, and for a word on seat `p` it turns around the origin by the angle

$$a_k = \frac{p}{base^{2k/d}} \qquad k = 0, 1, \ldots, d/2 - 1$$

$$y_{2k} = x_{2k} \cos a_k - x_{2k+1} \sin a_k$$

$$y_{2k+1} = x_{2k} \sin a_k + x_{2k+1} \cos a_k$$

The score of a query and a key is the dot product of the two **turned** vectors. A good check: move both words by the same number of seats, and the score must stay the same. Turning also never changes the length of a vector.

The starter's program fails this check. With `d = 2` all its scores are right. But take the query 1 2 2 1 on seat 3, the key 2 1 1 2 on seat 5 and base 100: it gives 0.896, and after moving both words 10 seats on it gives 2.576. The lengths change too.

**Find the fault and repair `turn(X, pos, base)`.** `X` is float64 of shape `(n, d)`, one vector a row; `pos` is int64 of shape `(n,)`, the seat of each row; `base` is a whole number. Return the turned vectors, shape `(n, d)`, and do not change the inputs. The function `turned_scores` below it is right: it turns `m` queries and `n` keys and returns their scores, shape `(m, n)`.

The program around these functions reads the cases and prints the scores.
