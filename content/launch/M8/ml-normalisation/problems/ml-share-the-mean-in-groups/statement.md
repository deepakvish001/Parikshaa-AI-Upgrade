A batch of pictures inside a network has shape `(N, C, H, W)`: `N` pictures, each with `C` channels of `H` by `W` numbers. The channels of a picture are cut into `G` groups of neighbours, all of the same size `C / G`: channels `0` to `C/G - 1` are the first group, the next `C/G` channels the second, and so on.

All numbers of one group **of one picture** share one mean $\mu$ and one variance $\sigma^2$. The divisor is the count of numbers in the group, $\frac{C}{G} \cdot H \cdot W$. Pictures never mix. For a number $x$ in channel $c$, with the $\mu$ and $\sigma^2$ of its own group:

$$y = \text{gain}_c \cdot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_c$$

The small number $\epsilon$ (`eps`) is added inside the root. The gain and the shift belong to the **channel**, not to the group.

The two ends are interesting. With `G = 1` a whole picture has one mean, so a loud channel stays louder than a quiet one. With `G = C` every channel is levelled alone, and that difference is gone.

**Write `level_groups(x, G, gain, shift, eps)`.** `x` is a float array of shape `(N, C, H, W)`, `G` divides `C`, `gain` and `shift` have shape `(C,)`. Return a new array of the same shape as `x`. Do not change the inputs.

The program around your function calls it with several values of `G` for the same pictures. The large tests hold millions of numbers: a Python loop over single numbers is too slow.
