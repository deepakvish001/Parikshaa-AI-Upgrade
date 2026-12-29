Improve a hidden Markov model from several recorded songs with `rounds` rounds of Baum-Welch.

- `start[i]`: chance a song begins in mood `i`;
- `trans[i][j]`: chance mood `i` is followed by mood `j`;
- `emit[i][o]`: chance mood `i` gives sound `o`.

The songs are independent; each begins afresh with `start`. In a song the sound `-1` is a **lost minute**: the mood was there and could change, but the minute says nothing about `emit`.

One **round**:

1. With the present guess, work out for every song the chances of the hidden moods, given that whole song.
2. Add the expected counts over **all** songs: how often a song begins in `i`, how often `i` is followed by `j`, how often sound `o` is **heard** in mood `i`.
3. Divide to get the new guess. All three parts change together:

$$\text{start}[i] = \frac{\text{begins in } i}{\text{number of songs}}, \quad \text{trans}[i][j] = \frac{i \text{ then } j}{\sum_{j'} i \text{ then } j'}, \quad \text{emit}[i][o] = \frac{o \text{ heard in } i}{\sum_{o'} o' \text{ heard in } i}$$

If the sum under a row of `trans` or `emit` is below $10^{-9}$, that row **keeps its old values**.

**Write `learn_habits(start, trans, emit, songs, rounds)`.** Shapes `(S,)`, `(S, S)`, `(S, M)`; `songs` is a list of 1-D arrays of different lengths. Do exactly `rounds` rounds. **Return four things:** `history`, the list of `rounds` total log chances (natural log) of all songs **before** each round, and the final `start`, `trans` and `emit`. Do not change the inputs.

Chances may be 0, but every song is possible under the first guess.
