Many actors play with a slightly old copy of the policy while one learner keeps improving it. The section below, written for this problem, corrects what the actors collected. Build it from the text.

### Setup

A batch has $B$ actors, and each one plays $T$ steps. At step $t = 0, \ldots, T - 1$ an actor sees a state with value estimate $V_t$, takes action $a_t$, gets reward $r_t$ and the flag `done`, which is 1 when this step **ended the episode**. After it the actor starts a new episode at once, inside the same row of steps. $V_T$, the estimate of the state after the last step, is given as `boot`. The behaviour policy $\mu$ is the softmax of the actor's logits; the target policy $\pi$ is the softmax of the learner's logits. Each actor is handled alone, so its index is left out below.

### Method

**Weights.** The ratio of the two policies for the action taken is cut off at two levels:

$$\rho_t = \min\left(\bar\rho,\ \frac{\pi(a_t)}{\mu(a_t)}\right), \qquad c_t = \min\left(\bar c,\ \frac{\pi(a_t)}{\mu(a_t)}\right)$$

Logits can be as large as 1000 in size, so work with logarithms of probabilities until the cut.

**Discount.** $\gamma_t = \gamma$ if `done` is 0 at step $t$, and $\gamma_t = 0$ if it is 1. This one rule serves every formula below.

**Targets.** The temporal difference of a step is

$$\delta_t = \rho_t \cdot (r_t + \gamma_t \cdot V_{t+1} - V_t)$$

and the target for the value of step $s$ is

$$v_s = V_s + \sum_{t=s}^{T-1} \left(\prod_{i=s}^{t-1} \gamma_i \cdot c_i\right) \cdot \delta_t$$

An empty product is 1. The product stops **before** $t$: the weight $c_t$ of a step only acts on what comes after it.

**Policy step.** With $v_T = V_T$, the advantage is built from the new **target** of the next state:

$$A_s = \rho_s \cdot (r_s + \gamma_s \cdot v_{s+1} - V_s)$$

The loss is $L = -\sum_s A_s \cdot \log \pi(a_s)$, added up over steps and actors, with $A_s$ held fixed as a plain number.

### What is reported

The targets $v$, the advantages $A$, and the gradient of $L$ with respect to the learner's logits.

**Write three functions.** `log_prob(logits, actions)` takes shapes `(T, B, K)` and `(T, B)` and returns the log-probability of each action, shape `(T, B)`. `vtrace(log_pi, log_mu, rewards, done, values, boot, gamma, rho_bar, c_bar)` returns $v$ and $A$, both of shape `(T, B)`; `boot` has shape `(B,)`. `logit_grad(logits, actions, adv)` returns the gradient, shape `(T, B, K)`. Do not change the inputs.
