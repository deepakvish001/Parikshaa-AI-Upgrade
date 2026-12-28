At a bus stand a model marks the parts of every spoken announcement: the bus, the place, the time. There are `c` types of parts, and `K = 2c + 1` tags with fixed numbers:

- `0` is `O`: the word is in no part;
- `2x - 1` is `B-x`: a part of type `x` begins (`x` from 1 to `c`);
- `2x` is `I-x`: the part of type `x` goes on.

**The rule:** `I-x` may stand only **right after** `B-x` or `I-x` of the same type. So it can never be the tag of the first word. Every other pair of neighbours is allowed.

A clerk has also checked some words by hand. `locked[i]` is the tag he fixed for word `i`, or `-1` if he left it open. A fixed tag must be kept, whatever the model thinks.

The model gives scores, larger is better. A road of tags $y_0, \dots, y_{n-1}$ has the total

$$S(y) = \sum_{i=0}^{n-1} emit(i, y_i) + \sum_{i=1}^{n-1} move(y_{i-1}, y_i)$$

where `move[a, b]` is the score of tag `b` right after tag `a`.

**Write `best_allowed(emit, move, locked)`.** `emit` has shape `(n, K)`, `move` has shape `(K, K)`, `locked` is an integer array of length `n`. Among the roads that keep the rule and every fixed tag, return the largest total and its road (an array of tag numbers).

- **Ties:** take the road whose last tag number is smallest; among those, the one whose second last tag is smallest; and so on back to the first word. All scores are multiples of 0.25, so sums are exact.
- **Nothing possible:** the clerk can make mistakes too. If no road is allowed, return `None` and the smallest `p` such that already the words `0` to `p` alone have no allowed road.

Do not change the inputs. The program around your function reads the cases and prints the results.
