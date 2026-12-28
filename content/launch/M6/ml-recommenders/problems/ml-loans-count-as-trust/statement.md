A colony keeps a shelf of tools that anyone may borrow: a drill, a ladder, a spanner set. Nobody gives stars. We only know **how many times** person $u$ borrowed tool $i$, called $r_{ui}$. A loan says "this person likes it", and more loans say it with more trust. No loan is only a weak "no".

So every pair of a person and a tool gets a wish $y_{ui}$, which is 1 if $r_{ui} > 0$ and 0 otherwise, and a trust $c_{ui} = 1 + \alpha \cdot r_{ui}$. Person $u$ has a row $p_u$ of `f` numbers, tool $i$ a row $q_i$ of `f` numbers, and the guess is $p_u \cdot q_i$. The loss is taken over **all** pairs, also those without a loan:

$$L = \sum_{u, i} c_{ui} \, (y_{ui} - p_u \cdot q_i)^2 + \lambda \left( \sum_u \|p_u\|^2 + \sum_i \|q_i\|^2 \right)$$

One **sweep** has two halves:

1. Keep all of $q$ fixed and set every $p_u$ to the exact values that make $L$ smallest.
2. Keep these new $p$ fixed and set every $q_i$ to the exact values that make $L$ smallest.

**Write `learn_from_loans(who, what, times, people, alpha, lam, Q, sweeps)`.** `who`, `what` and `times` are 1-D integer arrays: person `who[j]` borrowed tool `what[j]` exactly `times[j]` times, and every pair that is missing there has $r = 0$. `Q` is the starting table of the tools, shape `(tools, f)`; do not change it. Return `P` of shape `(people, f)`, the final `Q`, and a list with the loss $L$ after each sweep.

Someone may have no loans at all, and a tool may never have been borrowed. The program around your function reads the cases and prints the results.
