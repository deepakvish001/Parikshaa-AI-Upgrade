The library's helper keeps every note as a row of numbers, a **vector**. A question becomes a vector too. Two texts are about the same thing when their vectors point the same way. How long the vectors are says nothing: a long note is not a better note.

For a question $a$ and a note $b$ the closeness is

$$\text{closeness}(a, b) = \frac{a \cdot b}{\|a\| \, \|b\|}$$

where $a \cdot b$ is the sum of the products place by place, and $\|a\|$ is the length of $a$, the square root of the sum of its squares. If $a$ or $b$ has only zeros, the closeness is `0`.

**Write `notes_same_way(notes, asks, k)`.** `notes` is an integer array of shape `(n, d)`, and note `i` is row `i`, counted from 0. `asks` is an integer array of shape `(q, d)`, one question a row. For every question find the `k` notes with the largest closeness, largest first. **Round each closeness to 9 decimals before you compare**; if two are then equal, the note with the smaller number comes first. Return two arrays of shape `(q, k)`: the numbers of the notes, and their closeness. Do not change the inputs.

The program around your function reads the cases and prints the results.
