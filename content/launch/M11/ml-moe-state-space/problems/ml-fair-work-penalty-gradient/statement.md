A router left alone soon sends every question to the same tutor. That tutor learns more, looks better, and gets even more questions. A **fair work penalty** is added to the training loss to stop this.

There are `n` places in the batch and `E` tutors. Row $i$ of `S` holds the router's scores for place $i$. Some places are only filling: `real[i]` is 1 for a real question and 0 for filling. Filling counts **nowhere**. Let $N$ be the number of real questions.

- $p_{ie}$ is the softmax of row $i$ over all tutors.
- $f_e$ is the share of the $N$ real questions whose largest score is at tutor $e$. If several tutors share the largest score, the question counts for the one with the **smallest number**.
- $\bar{p}_e$ is the mean of $p_{ie}$ over the real questions.

$$L = \text{weight} \cdot E \cdot \sum_{e} f_e \, \bar{p}_e$$

The router learns from the gradient of $L$ with respect to every score. The shares $f_e$ come from counting, which has no useful slope, so they are treated as **fixed numbers**:

$$G_{ie} = \frac{\partial L}{\partial S_{ie}}, \quad f \text{ held fixed}$$

**Write `fair_work(S, real, weight)`.** `S` has shape (n, E), `real` shape (n,) with 0 and 1. Return $L$ and `G` with shape (n, E). The rows of `G` at filling places are 0. If there is no real question at all, $L$ is 0 and so is all of `G`.

Scores can be in the thousands. Do not change the inputs. The program around your function reads the cases and prints the results.
