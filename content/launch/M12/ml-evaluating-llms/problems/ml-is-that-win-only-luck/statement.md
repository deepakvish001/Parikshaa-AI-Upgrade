A cab app tests its new chat helper in duels against several rivals. A judge reads both replies and says win, tie or loss. A tie counts as half a win, so after $n$ duels the helper's **share** is

$$p = \frac{\text{wins} + 0.5 \cdot \text{ties}}{n}$$

The true share $q$ is not known. We say a value $q$ from 0 to 1 **fits** the duels when the share seen is at most `z` typical errors away from it:

$$|p - q| \le z \sqrt{\frac{q(1 - q)}{n}}$$

Note that the typical error uses $q$, not $p$. All values that fit make one unbroken range, from `low` to `high`.

**Write `luck_or_win(wins, ties, losses, z, width)`.** The first three are 1-D integer arrays, one place for each rival. Return four arrays:

- `low` and `high`, the two ends of the range;
- `verdict`: `1` if `low` is above 0.5, `-1` if `high` is below 0.5, else `0` (it may be luck);
- `extra`: the smallest whole number of **more** duels, 0 or above, after which `high - low` would be at most `width`, if the share stayed exactly $p$.

With no duels at all, every $q$ fits, and for `extra` the share is taken as 0.5. Do not change the inputs.
