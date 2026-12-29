A new service goes live in steps with a growing share of requests. After every look at the numbers, decide to roll back, move up a step or keep watching.

**Write `watch_ramp(shares, total, base, bad, lift, a, b)`.**

- At look $i$ there were `total[i]` requests, and the new service got $\lfloor \text{total}_i \cdot \text{share} / 100 \rfloor$ of them, where `share` is the present step's percent.
- The new service's requests are numbered 1, 2, 3, … over the whole release. `bad` lists the numbers that fail (numbers never reached do not matter).
- At look $i$ the old service failed with chance `base[i]`.

Two stories, each request failing on its own: **fine** means chance `base[i]`, **broken** means `lift · base[i]`.

The **score** is the natural log of (chance of what was seen if broken) / (chance if fine), over **all looks of the present step**. It starts at 0 in each step. After each look compare it with

$$\text{high} = \log \frac{1 - b}{a}, \qquad \text{low} = \log \frac{b}{1 - a}$$

- score $\ge$ `high`: stop with `ROLLBACK`.
- score $\le$ `low`: the step is passed. After the last step stop with `FINISH`; else the next look is in the next step, score back at 0.
- else continue. If looks run out, the answer is `WAIT`.

**Return `(verdict, look, step, sent, failed, score)`**: looks used, step at the end, all requests the new service got and how many failed (over all steps), and the last score. `look` and `step` count from 1. If a step other than the last is passed at the very last look, answer `WAIT` with the **new** step and score 0.
