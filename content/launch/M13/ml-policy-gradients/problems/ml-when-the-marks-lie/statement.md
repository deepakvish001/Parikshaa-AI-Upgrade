A helper robot at the gate of a school fair answers messages from visitors. An automatic **judge** marks its replies, and the robot is trained to please the judge. The judge is mostly right, but it also loves sweet talk that helps nobody. A little training makes the replies better. Too much training makes them worse, while the judge gets happier and happier. Where is the turning point?

For message $m$ there are a few possible replies. Reply $i$ has the base chance $p_i$, the judge's mark $q_i$ and its **true** worth $g_i$. You get `logw`, the base log weights: $p_i$ is $\exp(\text{logw}_i)$ divided by the sum of $\exp(\text{logw})$ over the replies **to the same message**. Training with the strength $\beta$ changes the chances to

$$\pi_\beta(i) = \frac{p_i \cdot \exp(\beta \cdot q_i)}{\sum_{j} p_j \cdot \exp(\beta \cdot q_j)}$$

where the sum again goes over the replies to the same message. One strength $\beta$ is used for **all** `M` messages. The true worth of the robot is the mean over the messages:

$$J(\beta) = \frac{1}{M} \sum_{m} \sum_{i \in m} \pi_\beta(i) \cdot g_i$$

**Write `when_marks_lie(logw, proxy, true, first, top)`.** `logw`, `proxy` (the $q_i$) and `true` (the $g_i$) are flat arrays with the replies to message 0, then those to message 1 and so on. `first[m]` is the place of the first reply to message $m$. Return three numbers:

1. the best strength $\beta^*$ in the range from 0 to `top`, the one with the largest $J$. When $J$ is the same for all strengths, return 0.
2. the gain $J(\beta^*) - J(0)$.
3. how far the robot has moved: the mean over the messages of $\sum_i \pi_{\beta^*}(i) \cdot \log(\pi_{\beta^*}(i) / p_i)$.

All three must be right to `0.000002`, the strength too. It is promised that $J$ is constant, or only rises, or only falls, or first rises and then falls. A peak inside the range is a clear one: there the slope of $J$ falls by more than 0.01 for each unit of strength. Away from the peak the slope is never smaller in size than 0.00000001. A constant $J$ comes only from messages in which all judge's marks are equal or all true worths are equal. The true worths may be large numbers that differ only a little, such as 1000000.2 and 1000000.5. Do not change the inputs.

The program around your function reads the cases and prints the results.
