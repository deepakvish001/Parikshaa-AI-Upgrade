A snack kiosk at a railway platform shows every visitor one offer, picked by a draw. Its log has `n` visits in order, numbered from 0. For visit $i$ it holds the kind of visitor $c_i$, the offer shown $a_i$, the chance $p_i$ that the draw had of showing exactly this offer, and the money earned $r_i$.

The owner has a new plan: $P[c, a]$ is the chance of showing offer $a$ to a visitor of kind $c$. What would the plan have earned per visit? It was never tried, so work it out from the log.

1. Split the visits into two halves: even numbers and odd numbers. For visit $i$, the guess $g_i[a]$ is the average money of the visits in the **other** half with kind $c_i$ and offer $a$. If the other half has no such visit, the guess is the average money of the whole other half.
2. The value of visit $i$ is what the guesses say about the plan, corrected by what really happened:

$$v_i = \sum_a P[c_i, a] \cdot g_i[a] + \frac{P[c_i, a_i]}{p_i} \cdot (r_i - g_i[a_i])$$

**Write `other_plan_earns(kind, offer, chance, money, plan)`.** The first four are 1-D arrays of length `n`; `plan` has shape `(C, K)`, one row for each kind of visitor. Return the average of the `n` values $v_i$ and its standard error: the standard deviation of the values (divide by $n - 1$) over $\sqrt{n}$.

The program around your function reads the cases and prints the results.
