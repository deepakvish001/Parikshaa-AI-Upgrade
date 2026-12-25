A sari showroom asked shoppers to compare its `n` saris two at a time. **Every pair was compared exactly once, and one of the two won.** The owner now wants a round window display with all the saris, where **each sari beat its right neighbour**. The display is a circle, so the last sari must also have beaten the first.

**Find such a ring that uses every sari exactly once**, or say that there is none. Any correct ring is accepted.

`beat[i]` is a string of `n` characters: the `j`-th character is `1` if sari `i` beat sari `j`, and `0` otherwise. Saris are numbered `1` to `n`.

Write the function `winningRing(n, beat)` (in Python and C: `winning_ring`; `beat[0]` is the string of sari 1) that returns the sari numbers around the ring, or an empty list. In C it writes them into `ring` and returns `1`, or returns `0`.
