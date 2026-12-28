A tea lab trained the same small grading model `k` times, each time with another setting: a learning rate and a momentum. All `k` logs were saved, but the file names were lost. A tool plays every setting again and says which log belongs to which setting.

**What the tool is meant to do.** Runs and settings are counted from 0.

**1.** The loss is $f(w) = \frac{1}{2} \sum_j a_j w_j^2$. Every run starts at the same $w$, with the velocity $v = 0$. For a setting with learning rate $\eta$ and momentum $\beta$ one step is

$$v \leftarrow \beta v + a \odot w, \qquad w \leftarrow w - \eta v$$

where $\odot$ multiplies number by number. Entry 0 of a log is the loss **before** the first step, entry $s$ the loss after $s$ steps.

**2.** A real log $L$ and a replayed one $S$ of the same length are this far apart, with $\ln$ the natural logarithm and every loss below $10^{-12}$ raised to $10^{-12}$ first:

$$\text{dist} = \sum_s (\ln L_s - \ln S_s)^2$$

**3.** `match_runs(dist)` gets the table `dist` of shape `(k, k)`: row $r$ is a run, column $c$ a setting. It returns a list `pick`, where `pick[r]` is the setting of run $r$. **Each setting belongs to exactly one run**, and the **sum** of `dist[r, pick[r]]` over all runs must be as small as possible.

**4.** Sums closer than `1e-9` are equal. Then return the list that comes first in dictionary order: smallest `pick[0]`, then smallest `pick[1]`, and so on.

**What is seen.** The distances were checked by hand and are right. No setting is used twice. But when somebody feeds the same logs in another order, the tool gives other names to them, and a person with a pencil often finds a matching with a smaller sum.

The program runs. **Find what is wrong and repair `match_runs`.** Do not change its input. The rest of the program is right.
