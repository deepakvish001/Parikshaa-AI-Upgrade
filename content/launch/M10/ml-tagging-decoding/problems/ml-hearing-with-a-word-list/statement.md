A microphone on a noisy platform writes down what it hears. The recording has $T$ frames, and for each frame a model gives the natural log chance of each of $K$ symbols. Symbol `0` is **silence**, the symbols `1` to `K-1` are sounds.

A **path** picks one symbol for each frame. Its **text** is what is left when every run of equal neighbours is made one symbol and then the silences are removed: `1 1 0 1 2 2` has the text `1 1 2`. The text may be empty.

A list of known words tells which sound likes to follow which. A text $c_1, \dots, c_m$ earns the bonus

$$\text{bonus}(c) = \gamma \cdot \sum_{i=1}^{m} \text{pair}_{c_{i-1}, c_i} \qquad \text{with } c_0 = 0$$

The **weight** of a path is the sum of its log chances plus the bonus of its text. The **total** of a text is the log of the sum of $e^{\text{weight}}$ over its living paths.

Not all texts can be kept. After every frame, the last one too:

1. Group all living paths by the text they have so far, and work out the total of every text.
2. Put the texts in order: larger total first, where totals are compared after rounding to 9 decimals (`round(x, 9)`); then the text with fewer symbols; then the text with the smaller symbol at the first place where they differ.
3. Keep the first `beam` texts. All paths of the other texts **die** and never come back. In the next frame every living path goes on with each of the $K$ symbols.

**Write `hear(logp, pair, gamma, beam)`.** `logp` has shape `(T, K)` and `pair` has shape `(K, K)` (row: the sound before, column: the new sound; column 0 is never used). Return the first text in the order after the last frame, as a list, and its total, not rounded.

The number of paths grows like $K^T$, and $e^{\text{weight}}$ can be too small for a float. Do not change the inputs. The program around your function reads the cases and prints the results.
