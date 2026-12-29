Train a perceptron to guess whether a seed sprouted (`1`) or not (`-1`) from a few whole numbers.

The rule has weights $w$, one per number, and a bias $b$, all starting at 0. The score of seed $x$ is

$$s = w \cdot x + b$$

A positive score guesses `1` and a negative score `-1`. The guess is right only when $y \cdot s > 0$, with $y$ the true label. So a score of exactly 0 is **always a mistake**.

Seeds are shown from first row to last. After a right guess nothing changes. After a mistake the rule changes at once, before the next seed:

$$w_{\text{new}} = w + y\,x, \qquad b_{\text{new}} = b + y$$

One walk over all rows is a pass. Training ends after the first pass with no mistake, or after `passes` passes, whichever comes first.

**Write `learn_from_mistakes(X, y, passes)`.** `X` is an integer array of shape `(n, d)`, `y` has shape `(n,)`. **Return `w`, `b` and a list** with the number of mistakes in each pass made. A last pass without mistakes is in the list too, as a 0. Do not change the inputs.
