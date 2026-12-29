Build a linear diffusion noise schedule and find how much of the picture is left after each day.

**Write `picture_left(T, first, last, line)`.** The values $\beta_1, \ldots, \beta_T$ go from `first` to `last` in equal steps, both ends used. When `T` is 1, the only value is `first`.

On day `t` (counted from 1) the part that stays is $\alpha_t = 1 - \beta_t$. The share of the first picture left after day `t` is

$$\bar\alpha_t = \alpha_1 \cdot \alpha_2 \cdot \ldots \cdot \alpha_t$$

**Return two things:**

- a 1-D float array `(T,)` with the share after day 1, day 2, ..., day `T`;
- the number of the first day whose share is **less than** `line`, or `0` if there is none.
