Normalise pictures over groups of neighbouring channels.

A batch has shape `(N, C, H, W)`. The channels of a picture are cut into `G` groups of size `C / G`: channels `0` to `C/G - 1` first, the next `C/G` second, and so on.

All numbers of one group **of one picture** share one mean $\mu$ and variance $\sigma^2$; the divisor is $\frac{C}{G} \cdot H \cdot W$. Pictures never mix. For a number $x$ in channel $c$, with its group's $\mu$ and $\sigma^2$:

$$y = \text{gain}_c \cdot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_c$$

$\epsilon$ (`eps`) is added inside the root. Gain and shift belong to the **channel**, not the group.

With `G = 1` a whole picture has one mean; with `G = C` every channel is normalised alone.

**Write `level_groups(x, G, gain, shift, eps)`.** `x` is a float array of shape `(N, C, H, W)`, `G` divides `C`, `gain` and `shift` have shape `(C,)`. Return a new array shaped like `x`. Do not change the inputs.

The program calls it with several values of `G`. Large tests hold millions of numbers: a Python loop over single numbers is too slow.
