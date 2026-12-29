`n` saris were compared two at a time: **every pair exactly once, and one of the two won.** **Find a ring that uses every sari exactly once, where each sari beat its right neighbour**, or say that there is none.

- The ring is a circle, so the last sari must also have beaten the first.
- Any correct ring is accepted.
- `beat[i]` is a string of `n` characters: the `j`-th character is `1` if sari `i` beat sari `j`, and `0` otherwise.
- Saris are numbered `1` to `n`.

Write the function `winningRing(n, beat)` (in Python and C: `winning_ring`; `beat[0]` is the string of sari 1) that returns the sari numbers around the ring, or an empty list. In C it writes them into `ring` and returns `1`, or returns `0`.
