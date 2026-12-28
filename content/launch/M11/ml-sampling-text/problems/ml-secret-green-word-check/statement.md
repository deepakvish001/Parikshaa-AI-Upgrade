A computer that plays the word game leaves a secret mark in its texts. For every pair of neighbouring words $(x, y)$ a secret rule says if $y$ is **green** after $x$:

$$(a \cdot x + b \cdot y + c) \bmod m < g$$

An honest writer hits green with a chance of about $\gamma = g / m$. The computer prefers green words, so its texts have too many of them.

`words` holds `n` word numbers, so there are `n - 1` pairs; pair `i` is `(words[i], words[i + 1])`. A phrase that is said again proves nothing new, so in any part of the text **each different pair counts once**. If a part has $T$ different pairs and $G$ of them are green, its score is

$$z = \frac{G - \gamma T}{\sqrt{T \cdot \gamma \cdot (1 - \gamma)}}$$

Two things are asked:

- `T`, `G` and `z` of the whole text;
- the most suspicious **stretch** of exactly `w` pairs in a row: the place of its first pair and its `z`. A pair that comes twice inside the stretch counts once in it. A pair that also came before the stretch still counts.

The stretch with the highest `z` wins. Scores that differ by less than `0.000000001` are equal, and then the stretch that starts first wins.

**Write `green_check(words, w, a, b, c, m, g)`.** `words` is a 1-D `int64` array, the rest are whole numbers. Return `T`, `G`, `z`, the start of the stretch (counted from 0) and its `z`. Do not change `words`.

The program around your function reads the cases and prints the results.
