Training harder against an imperfect judge first raises true quality, then lowers it. Find the training strength $\beta$ where true quality is highest.

**Write `when_marks_lie(logw, proxy, true, first, top)`.** `logw` (base log weights), `proxy` (judge's marks $q_i$) and `true` (true worths $g_i$) are flat arrays: replies of message 0, then message 1, and so on. `first[m]` is the place of message $m$'s first reply.

The base chance $p_i$ is $\exp(\text{logw}_i)$ over the sum of $\exp(\text{logw})$ for the **same message**. At strength $\beta$:

$$\pi_\beta(i) = \frac{p_i \cdot \exp(\beta \cdot q_i)}{\sum_{j} p_j \cdot \exp(\beta \cdot q_j)}$$

One $\beta$ serves **all** `M` messages:

$$J(\beta) = \frac{1}{M} \sum_{m} \sum_{i \in m} \pi_\beta(i) \cdot g_i$$

**Return three numbers:**

1. $\beta^*$ in 0 to `top` with the largest $J$; if $J$ is the same for all, 0;
2. the gain $J(\beta^*) - J(0)$;
3. the mean over messages of $\sum_i \pi_{\beta^*}(i) \cdot \log(\pi_{\beta^*}(i) / p_i)$.

All three must be right to `0.000002`. $J$ is promised constant, only rising, only falling, or rising then falling. At an inside peak the slope of $J$ falls by more than 0.01 per unit of strength; away from it the slope is never smaller in size than 0.00000001. $J$ is constant only when each message has all judge marks equal or all true worths equal. True worths may be large and differ slightly, like 1000000.2 and 1000000.5. Do not change the inputs.
