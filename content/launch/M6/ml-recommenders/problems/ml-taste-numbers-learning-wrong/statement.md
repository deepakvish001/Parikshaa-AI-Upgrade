Repair SGD matrix factorisation of star ratings. Passenger $u$ has a row $p_u$ and magazine $i$ a row $q_i$ of `k` numbers; the guess is $p_u \cdot q_i$. Cards (passenger $u$, magazine $i$, stars $r$) are learned one by one in order:

$$e = r - p_u \cdot q_i$$

$$p_u' = p_u + \eta \, (e \, q_i - \lambda \, p_u)$$

$$q_i' = q_i + \eta \, (e \, p_u - \lambda \, q_i)$$

$\eta$ is `rate`, $\lambda$ is `shrink`, $'$ marks the new rows, and **everything on the right side is the value before this card**. One pass over all cards is a round; after each, record

$$\text{RMSE} = \sqrt{\frac{1}{n} \sum (r - p_u \cdot q_i)^2}$$

The program's error even falls, but after a single card the passenger's row agrees with the rule and the magazine's row does not, and a second call with the same start tables gives other numbers than the first.

**Repair `learn_tastes(passenger, magazine, stars, P, Q, rate, shrink, rounds)`.** `P`, `Q` are the start tables, 2-D float arrays, a row per passenger and per magazine. **Return the learned tables and the list of errors**, one per round. The start tables must stay as they were: your function is called **twice** with the same arrays and the second result is printed.
