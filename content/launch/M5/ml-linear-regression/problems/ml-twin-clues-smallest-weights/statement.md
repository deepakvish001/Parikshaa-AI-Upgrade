Solve least squares when some columns only repeat what others say, so that many weight vectors are equally good.

`X` is the table with $n$ rows and $d$ columns, $y$ the targets and $w$ one weight per column. $Xw$ are the predictions. The length $\|v\|$ of a list of numbers $v$ is the square root of the sum of its squares. There is no starting weight. A **best** weight vector makes the sum of squared misses $\|y - Xw\|^2$ as small as possible.

**Write `smallest_weights(X, y)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. **Return three things:**

- the **rank** of `X`: how many of its columns are truly needed, so that all others can be built from them. Work it out from the singular values of `X`: count those above $10^{-9}$ times the largest. A table of zeros has rank 0;
- among all best weight vectors the one with the **smallest length** $\|w\|$. There is always exactly one;
- an array of length `d` with 1 where the weight of the column is **the same in every best vector**, and 0 where it can change. A column of zeros gets 0, since any weight on it is fine.

`n` may be smaller than `d`. Do not change the inputs.
