A recorder in a forest writes down one sound a minute. The bird itself has a hidden **mood**, which may change every minute, and the mood decides which sound is likely.

There are `K` bird species, and each has its own model with `S` moods and `M` sounds:

- `starts[k][i]`: the chance that the first minute is in mood `i`;
- `trans[k][i][j]`: the chance that mood `i` is followed by mood `j`;
- `emits[k][i][o]`: the chance that mood `i` gives sound `o`.

For moods $z_1 \ldots z_n$ and sounds $o_1 \ldots o_n$, the chance of both together is

$$P(o, z) = \text{start}(z_1) \cdot \text{emit}(z_1, o_1) \cdot \text{trans}(z_1, z_2) \cdot \text{emit}(z_2, o_2) \cdots$$

Nobody saw the moods, so the chance of the sounds is the sum over **every** list of moods: $P(o) = \sum_z P(o, z)$.

A sound of `-1` means the recorder failed in that minute. The minute still passed and the mood could still change, but it has no `emit` factor.

**Write `night_scores(starts, trans, emits, sounds)`.** The shapes are `(K, S)`, `(K, S, S)`, `(K, S, M)` and `(n,)`. Return two things: a list of the `K` values $\log P(o)$ (natural log), with `-inf` where $P(o)$ is exactly 0, and the index of the best species. Values within `0.000001` of the largest count as equal, and the smallest index wins. If every value is `-inf`, the index is `-1`.

Chances may be exactly 0. A chance as small as $10^{-5000}$ is **not** 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
