A chess club has a panel of `n` models. For a position each model says "White wins" or "White does not win". On the positions of the club, model `i` is right with chance `p[i]`. The panel as a whole is called **right** on a position when **at least `k`** of its `n` models are right.

Nobody has checked how the mistakes of the models go together. They may fail on the same positions, on different ones, or in any other pattern; only the `n` single chances are known.

$$V = \text{chance that at least } k \text{ of the } n \text{ models are right}$$

**Write `vote_range(p, k)`.** `p` is a 1-D float array of length `n` and `k` an `int` from 1 to `n`. Return two numbers, `low` and `high`: the smallest and the largest value that $V$ can have over **all** joint patterns of right and wrong in which every model `i` is right with chance exactly `p[i]`. Both values must really be reached by some pattern; a bound that no pattern meets is not the answer.

The models are not independent unless a pattern happens to make them so. Do not change `p`.
