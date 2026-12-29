For each question vector, find the `k` note vectors with the highest cosine similarity.

**Write `notes_same_way(notes, asks, k)`.**

- `notes`: integer array of shape `(n, d)`. Note `i` is row `i`, counted from 0.
- `asks`: integer array of shape `(q, d)`, one question per row.

The closeness of a question $a$ and a note $b$ is

$$\text{closeness}(a, b) = \frac{a \cdot b}{\|a\| \, \|b\|}$$

Here $a \cdot b$ is the sum of the products place by place. $\|a\|$ is the length of $a$: the square root of the sum of its squares. If $a$ or $b$ has only zeros, the closeness is `0`. So only the direction of a vector matters, not its length.

**Round each closeness to 9 decimals before you compare.** If two are then equal, the note with the smaller number comes first.

**Return two arrays of shape `(q, k)`**: for every question, the note numbers, largest closeness first, and their closeness. Do not change the inputs.
