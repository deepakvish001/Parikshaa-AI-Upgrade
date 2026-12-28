A bird has `S` hidden moods. The mood may change every minute and decides which of `M` sounds is likely. We have several recorded songs of this bird and a first guess of its habits:

- `start[i]`: the chance that a song begins in mood `i`;
- `trans[i][j]`: the chance that mood `i` is followed by mood `j`;
- `emit[i][o]`: the chance that mood `i` gives sound `o`.

The songs are independent: each one begins afresh with `start`. In a song, the sound `-1` is a **lost minute**: the mood was there and could change, but we did not hear the sound, so the minute says nothing about `emit`.

One **round** makes the guess better:

1. With the present guess, work out for every song the chances of the hidden moods, given that whole song.
2. Add up the expected counts over **all** songs: how often a song begins in `i`, how often `i` is followed by `j`, how often sound `o` is **heard** in mood `i`.
3. Divide the counts to get the new guess. All three parts change together, after step 2:

$$\text{start}[i] = \frac{\text{begins in } i}{\text{number of songs}}, \quad \text{trans}[i][j] = \frac{i \text{ then } j}{\sum_{j'} i \text{ then } j'}, \quad \text{emit}[i][o] = \frac{o \text{ heard in } i}{\sum_{o'} o' \text{ heard in } i}$$

If the sum under a row of `trans` or of `emit` is below $10^{-9}$, there is nothing to learn from: that row **keeps its old values**.

**Write `learn_habits(start, trans, emit, songs, rounds)`.** The shapes are `(S,)`, `(S, S)` and `(S, M)`; `songs` is a list of 1-D arrays of different lengths. Do exactly `rounds` rounds. Return four things: `history`, the list of `rounds` values with the total log chance (natural log) of all songs **before** each round, and the final `start`, `trans` and `emit`. Do not change the inputs.

Chances may be 0, but every song is possible under the first guess. The program around your function reads the cases and prints the results.
