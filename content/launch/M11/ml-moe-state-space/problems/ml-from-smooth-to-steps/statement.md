A state space layer remembers a sentence in `n` numbers, its **state** $x$. On paper the state moves smoothly in time. Each number $i$ has its own rate $a_i$ and is pushed by `m` inputs $u$:

$$\frac{d x_i}{dt} = a_i x_i + \sum_{j} B_{ij} u_j$$

A computer works in steps of length $\Delta$ (`step`). You need numbers $\bar{a}_i$ and $\bar{B}_{ij}$ that turn the state at one step into the state at the next:

$$x_i^{new} = \bar{a}_i x_i + \sum_{j} \bar{B}_{ij} u_j$$

There are two rules in use.

**Rule `hold`.** The input stays the same during the whole step, and the smooth equation is followed exactly. Then

$$\bar{a}_i = \exp(a_i \Delta), \quad \bar{B}_{ij} = B_{ij} \int_0^{\Delta} \exp(a_i s) \, ds$$

**Rule `middle`.** The change over a step is $\Delta$ times the rate, and the rate uses the average of the old and the new state:

$$x_i^{new} - x_i = \Delta \left( a_i \frac{x_i^{new} + x_i}{2} + \sum_{j} B_{ij} u_j \right)$$

Solve this for $x_i^{new}$ by hand to find its $\bar{a}_i$ and $\bar{B}_{ij}$.

**Write `to_steps(a, B, step, rule)`.** `a` has shape (n,), `B` has shape (n, m), `step` is a positive number and `rule` is the text `"hold"` or `"middle"`. Return $\bar{a}$ with shape (n,) and $\bar{B}$ with shape (n, m).

A rate may be exactly 0, or as small as $10^{-15}$, and the answer must still be within the tolerance. Do not change the inputs. The program around your function reads the cases and prints the results.
