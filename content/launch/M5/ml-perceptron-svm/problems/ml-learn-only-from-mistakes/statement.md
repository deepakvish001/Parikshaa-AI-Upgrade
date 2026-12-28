A seed shop writes down a few whole numbers for each seed, such as water and warmth, and whether it sprouted (`1`) or not (`-1`). It wants a simple rule that guesses this from the numbers.

The rule keeps one weight for each number, $w$, and a bias $b$. All of them start at 0. For a seed $x$ the score is

$$s = w \cdot x + b$$

A positive score guesses `1` and a negative score guesses `-1`. The guess is right only when $y \cdot s > 0$, where $y$ is the true label. So a score of exactly 0 is **always a mistake**.

The seeds are shown one by one, from the first row to the last. After a right guess nothing changes. After a mistake the rule changes at once, before the next seed is shown:

$$w_{\text{new}} = w + y\,x, \qquad b_{\text{new}} = b + y$$

One walk over all rows is a pass. Training ends after the first pass with no mistake, or after `passes` passes, whichever comes first.

**Write `learn_from_mistakes(X, y, passes)`.** `X` is an integer array of shape `(n, d)` and `y` has shape `(n,)`. Return `w`, `b` and a list with the number of mistakes in each pass that was made. A last pass without mistakes is in the list too, as a 0. Do not change the inputs.
