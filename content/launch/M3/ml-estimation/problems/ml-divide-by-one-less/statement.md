A clinic has `N` patients, and each one's fever is written on a slip in a box. The **true spread** of the box is the mean squared distance of all `N` slips from their mean $\mu$:

$$\sigma^2 = \frac{1}{N} \sum_{j=1}^{N} (v_j - \mu)^2$$

A student may not read the whole box. She draws one slip, notes its value, **puts it back**, and does this `n` times, so the same slip can come again. From her values $x_1, \ldots, x_n$, with mean $\bar{x}$, she guesses the spread by a rule with a whole number $c$:

$$G = \frac{1}{n - c} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

$G$ changes from one try to the next. All $N^n$ ordered ways to draw are equally likely.

**Write `average_guess(values, n, c)`.** `values` is a 1-D float array with the `N` slips. Return two numbers:

1. the average of $G$ over all $N^n$ ways to draw;
2. that average minus $\sigma^2$. It is negative when the rule guesses too low.

There are far too many ways to go through them one by one: work out a short formula on paper first, then write it as code. Slips with equal values are still different slips. Do not change the input.

The program around your function reads the cases and prints the results.
