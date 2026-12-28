A travel desk has a new helper but does not want to try it on real people yet. It has `E` logged trips of the **old** helper. How good would the **new** one have been on them?

A trip is a row of steps. At step $t$ (from 0) the log has the situation `state`, the tool the old helper chose (`action`), the chance `logged` with which it chose that tool, and the points `reward` for the step. The new helper is a table: `policy[s, a]` is its chance to choose tool `a` in situation `s`.

**Weights.** For trip $i$ the product up to step $t$ is

$$\rho_{i,t} = \prod_{k=0}^{t} \frac{\text{policy}[s_{i,k}, a_{i,k}]}{\text{logged}_{i,k}}$$

The weight is this product, cut at `clip`: $w_{i,t} = \min(\text{clip}, \rho_{i,t})$. The cut is only for use at step $t$; the product itself goes on **uncut**. A trip that has ended keeps its **last** weight for all later steps, with reward 0.

**Score.** With $T$ the length of the longest trip and $\gamma$ the discount `gamma`,

$$V = \sum_{t=0}^{T-1} \gamma^t \cdot \frac{\sum_i w_{i,t}\, r_{i,t}}{\sum_i w_{i,t}}$$

**Trust.** At each step, the number of trips that really count is

$$N_t = \frac{(\sum_i w_{i,t})^2}{\sum_i w_{i,t}^2}$$

Here $r_{i,t}$ is the reward of trip $i$ at step $t$, and all sums over $i$ go over all `E` trips. If all weights of a step are exactly 0, the step adds 0 to $V$ and its $N_t$ is 0.

**Write `score_new(policy, lens, state, action, logged, reward, gamma, clip)`.** `lens` has the length of each trip; the four step arrays are flat, one trip after another. Return three numbers: the old helper's own score (the plain mean over the trips of $\sum_t \gamma^t r_{i,t}$), $V$, and the smallest $N_t$ over the steps $0$ to $T-1$. Do not change the inputs.

The numbers are exact in the sense of the formulas: a weight like $10^{-400}$ is small but not 0, and it can still decide a step.
