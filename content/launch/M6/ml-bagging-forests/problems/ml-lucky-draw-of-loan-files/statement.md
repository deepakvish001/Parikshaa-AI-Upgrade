A loan desk has `n` old files, numbered from 0. It wants to train `T` trees, and every tree should learn from its own pile. For one pile a clerk draws a file number `m` times, and puts the number **back** each time. So a file can be in a pile twice or more, and some files are not in it at all.

The draws are given. **Write `draw_report(draws, n)`**, where `draws` is an integer array of shape `(T, m)`. Return four things:

- `counts`, an integer array of shape `(T, n)`: how many times each tree drew each file.
- `share`, one value per tree: the number of **different** files in its pile, divided by `n`.
- `missed`, one integer per file: how many trees never drew it.
- `chance`, one number: the chance that one given file is in a pile of `m` draws, when every draw is fair.

$$\text{chance} = 1 - \left(1 - \frac{1}{n}\right)^{m}$$

Here $n$ is the number of files and $m$ the number of draws for one tree; the two may differ. Do not change `draws`, and try to do it without a Python loop over the draws.

The program around your function reads the cases and prints the results.
