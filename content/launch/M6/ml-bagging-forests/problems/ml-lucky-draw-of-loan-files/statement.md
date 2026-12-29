Summarise the bootstrap samples of a random forest. There are `n` files numbered from 0 and `T` trees; each tree draws a file `m` times **with replacement**.

**Write `draw_report(draws, n)`**, where `draws` is an integer array of shape `(T, m)`. **Return four things:**

- `counts`, an integer array of shape `(T, n)`: how many times each tree drew each file.
- `share`, one value per tree: the number of **different** files in its pile, divided by `n`.
- `missed`, one integer per file: how many trees never drew it.
- `chance`, one number: the chance that one given file is in a pile of `m` fair draws.

$$\text{chance} = 1 - \left(1 - \frac{1}{n}\right)^{m}$$

Here $n$ is the number of files and $m$ the number of draws for one tree; they may differ. Do not change `draws`, and try to do it without a Python loop over the draws.
