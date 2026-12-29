For `K` bird species, each a hidden Markov model, compute the log probability of a night's sounds and name the best species.

Each model has `S` hidden moods and `M` sounds:

- `starts[k][i]`: chance the first minute is in mood `i`;
- `trans[k][i][j]`: chance mood `i` is followed by mood `j`;
- `emits[k][i][o]`: chance mood `i` gives sound `o`.

For moods $z_1 \ldots z_n$ and sounds $o_1 \ldots o_n$:

$$P(o, z) = \text{start}(z_1) \cdot \text{emit}(z_1, o_1) \cdot \text{trans}(z_1, z_2) \cdot \text{emit}(z_2, o_2) \cdots$$

The moods are unseen, so $P(o) = \sum_z P(o, z)$. A sound of `-1` means the recorder failed: the minute passed and the mood could change, but there is no `emit` factor.

**Write `night_scores(starts, trans, emits, sounds)`.** Shapes: `(K, S)`, `(K, S, S)`, `(K, S, M)`, `(n,)`. **Return two things:** a list of the `K` values $\log P(o)$ (natural log), with `-inf` where $P(o)$ is exactly 0, and the index of the best species. Values within `0.000001` of the largest are equal and the smallest index wins. If every value is `-inf`, the index is `-1`.

Chances may be exactly 0. A chance as small as $10^{-5000}$ is **not** 0. Do not change the inputs.
