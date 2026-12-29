**Find the bug** in a tool that matches `k` saved training logs to `k` settings (learning rate and momentum). Runs and settings are counted from 0.

**1.** The loss is $f(w) = \frac{1}{2} \sum_j a_j w_j^2$. Every run starts at the same $w$, with velocity $v = 0$. With learning rate $\eta$ and momentum $\beta$ one step is

$$v \leftarrow \beta v + a \odot w, \qquad w \leftarrow w - \eta v$$

($\odot$ multiplies number by number). Entry 0 of a log is the loss **before** the first step, entry $s$ the loss after $s$ steps.

**2.** A real log $L$ and a replayed one $S$ of the same length are this far apart, with $\ln$ the natural log and every loss below $10^{-12}$ raised to $10^{-12}$ first:

$$\text{dist} = \sum_s (\ln L_s - \ln S_s)^2$$

**3.** `match_runs(dist)` gets the table `dist` of shape `(k, k)`: row $r$ a run, column $c$ a setting. It returns `pick`, where `pick[r]` is the setting of run $r$. **Each setting belongs to exactly one run**, and the **sum** of `dist[r, pick[r]]` over all runs must be as small as possible.

**4.** Sums closer than `1e-9` are equal. Then return the list that comes first in dictionary order: smallest `pick[0]`, then smallest `pick[1]`, and so on.

**What is seen.** The distances are right and no setting is used twice. But the same logs in another order get other settings, and by hand one often finds a matching with a smaller sum.

**Find what is wrong and repair `match_runs`.** Do not change its input. The rest of the program is right.
