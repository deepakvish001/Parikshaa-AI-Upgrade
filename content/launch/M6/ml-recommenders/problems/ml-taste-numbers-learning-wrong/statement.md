A ferry has a small reading room. Passengers give stars to its magazines, and the crew wants to learn a few **taste numbers**: a row $p_u$ of `k` numbers for each passenger $u$ and a row $q_i$ of `k` numbers for each magazine $i$. The guess for a rating is $p_u \cdot q_i$, the sum of the products of the two rows.

The numbers are learned card by card, in the order given. For one card (passenger $u$, magazine $i$, stars $r$), the crew's notebook says:

$$e = r - p_u \cdot q_i$$

$$p_u' = p_u + \eta \, (e \, q_i - \lambda \, p_u)$$

$$q_i' = q_i + \eta \, (e \, p_u - \lambda \, q_i)$$

Here $\eta$ is `rate`, $\lambda$ is `shrink`, and the marks $'$ stand for the new rows. **Everything on the right side is the value before this card.** One pass over all cards is a round. After each round the crew writes down the error over all cards with the numbers of that moment:

$$\text{RMSE} = \sqrt{\frac{1}{n} \sum (r - p_u \cdot q_i)^2}$$

The program in the editor should do this, and its error even falls. But something is wrong. After a single card the passenger's row agrees with the notebook and the magazine's row does not. And when the function is called a second time with the same start tables, it returns other numbers than the first time.

**Repair `learn_tastes(passenger, magazine, stars, P, Q, rate, shrink, rounds)`.** `P` and `Q` are the start tables, 2-D float arrays with one row a passenger and one row a magazine. Return the learned tables and the list of errors, one a round. The start tables must stay as they were: the program around your function calls it **twice** with the same arrays and prints the second result.
