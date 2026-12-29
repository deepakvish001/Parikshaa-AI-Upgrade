Return the average of the spread guess over all possible samples, and its bias.

A box has `N` values with mean $\mu$; the **true spread** is

$$\sigma^2 = \frac{1}{N} \sum_{j=1}^{N} (v_j - \mu)^2$$

`n` values are drawn **with replacement**, giving $x_1, \ldots, x_n$ with mean $\bar{x}$. The guess is

$$G = \frac{1}{n - c} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

with whole number $c$. All $N^n$ ordered draws are equally likely.

**Write `average_guess(values, n, c)`.** `values` is a 1-D float array of `N` values.

**Return two numbers:**

1. the average of $G$ over all $N^n$ draws;
2. that average minus $\sigma^2$ (negative when the rule guesses low).

There are too many draws to enumerate: derive a short formula first. Equal values are still different slips. Do not change the input. The surrounding program reads the cases and prints the results.
