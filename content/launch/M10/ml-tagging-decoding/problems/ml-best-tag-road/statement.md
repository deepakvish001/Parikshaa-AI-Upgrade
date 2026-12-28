A song archive marks every word of a line with one of `K` tags: singer, raga, place and so on. In the line "Gauri sang Gauri", one word is a singer and the other a raga. A word alone cannot settle it; its neighbours can.

A model gives scores. They are logs, so they are **added**, and larger is better. For a line of `n` words and a choice of tags $y_0, \dots, y_{n-1}$ (a **road**) the total is

$$S(y) = start(y_0) + \sum_{i=0}^{n-1} emit(i, y_i) + \sum_{i=1}^{n-1} move(y_{i-1}, y_i) + end(y_{n-1})$$

Here `emit[i, b]` says how well tag `b` suits word `i`, and `move[a, b]` how well tag `b` follows tag `a`: the row is the tag before, the column the tag after.

**Write `best_road(emit, move, start, end)`.** The shapes are `(n, K)`, `(K, K)`, `(K,)` and `(K,)`. Return the largest total and its road, an array of `n` tag numbers from `0` to `K-1`.

**Ties.** If several roads have the largest total, compare them from the **last** word: take the road whose last tag is smallest; among those, the one whose second last tag is smallest; and so on back to the first word. Every score is a multiple of 0.25, so sums are exact and equal totals are really equal.

Do not change the inputs. The program around your function reads the cases and prints the results.
