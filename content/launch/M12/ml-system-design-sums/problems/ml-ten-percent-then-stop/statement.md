A cab app puts a new fare service live in steps. In step 1 it gets a small share of all requests, in the next step a larger one. After every look at the numbers you **roll back**, **move up a step** or **go on watching**.

At look $i$ there were `total[i]` requests in all, and the new service got $\lfloor \text{total}_i \cdot \text{share} / 100 \rfloor$ of them, where `share` is the percent of the present step. The requests of the new service are numbered 1, 2, 3, … over the whole release, and `bad` lists the numbers of those that fail. (Numbers never reached do not matter.)

The normal chance of a failure is not fixed: at look $i$ the old service failed with chance `base[i]`, because evenings are harder. Two stories are compared:

- **Fine**: each new request fails with chance `base[i]`.
- **Broken**: each new request fails with chance `lift · base[i]`.

Every request fails or not on its own. The **score** is the natural log of (chance of what was seen if broken) divided by (chance of what was seen if fine), over **all looks of the present step**. It starts at 0 in each step. After each look compare it with two lines:

$$\text{high} = \log \frac{1 - b}{a}, \qquad \text{low} = \log \frac{b}{1 - a}$$

- score $\ge$ `high`: stop with `ROLLBACK`.
- score $\le$ `low`: the step is passed. After the last step stop with `FINISH`; else the next look belongs to the next step, with the score back at 0.
- else go on. If the looks run out, the answer is `WAIT`.

**Write `watch_ramp(shares, total, base, bad, lift, a, b)`.** Return `(verdict, look, step, sent, failed, score)`: the number of looks used, the step at the end, all requests the new service got and how many of them failed (over all steps), and the last score. `look` and `step` count from 1. When a step was passed at the very last look and it was not the last step, the answer is `WAIT` with the **new** step and score 0.
