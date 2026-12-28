A diffusion model learns to repair pictures. To make practice material for it, we spoil a clean picture slowly, a little on each of `T` days, like ink dropped into clear water.

On day `t` (days are counted from 1) a part $\beta_t$ of what is there is replaced by noise. The part that stays is $\alpha_t = 1 - \beta_t$. The **share** of the first picture that is still there after day `t` is all the staying parts multiplied together:

$$\bar\alpha_t = \alpha_1 \cdot \alpha_2 \cdot \ldots \cdot \alpha_t$$

The values $\beta_1, \ldots, \beta_T$ go from `first` to `last` in equal steps, and both ends are used. When `T` is 1, the only value is `first`.

**Write `picture_left(T, first, last, line)`.** Return two things:

- a 1-D float array of shape `(T,)` with the share after day 1, day 2, ..., day `T`;
- the number of the first day whose share is **less than** `line`, or `0` if there is no such day.

The program around your function reads the cases and prints the results.
