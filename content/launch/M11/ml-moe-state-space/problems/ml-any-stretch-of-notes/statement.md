A small music model listens to a tune of `n` notes. It keeps a **state** $h$, a column of `m` numbers. The keyboard has `K` keys. Key $j$ has its own matrix $A_j$ and its own vector $b_j$, and hearing it changes the state like this:

$$h \leftarrow A_j\, h + b_j$$

The notes are heard one after another, from left to right. A long tune is studied in many pieces: for each piece you get a place to begin, a place to stop and the state just before the first note of the piece.

**Write `play_stretches(A, b, notes, left, right, start)`.**

- `A` has shape (K, m, m) and `b` has shape (K, m).
- `notes` is an integer array of length `n`: the key of each note, from 0 to K - 1. The notes are numbered from 0 too.
- `left` and `right` are integer arrays of length `q`. Piece $i$ hears the notes `left[i]`, `left[i] + 1`, ..., `right[i] - 1`. The note at `right[i]` is **not** heard.
- `start` has shape (q, m): row $i$ is the state before piece $i$.

Return an array of shape (q, m) whose row $i$ is the state after piece $i$. If `left[i]` equals `right[i]`, no note is heard and the state stays as it was. The pieces do not touch each other. Do not change the inputs.

There can be thousands of pieces, each almost as long as the tune, so hearing every note of every piece again takes too long.

The program around your function reads the cases and prints the results.
