Compute the exact value of a fixed random policy, for `K` different reward sheets at once.

**Write `route_price(pi, P, R, end, gamma)`.** `pi` `(S, A)`: chance $\pi_{s,a}$ of taking lane $a$ at stop $s$. `P` `(S, A, S)`: chance $P_{s,a,s'}$ that lane $a$ then leads to $s'$. `R` `(S, A, K)`: the number $R_{s,a,k}$ written on sheet $k$. `end` is an array of 0 and 1, with 1 for an end stop. What is written one trip later counts $\gamma$ times as much, two trips later $\gamma^2$ times, and so on. At an **end** stop nothing more is written.

$V_{s,k}$ is the expected discounted total on sheet $k$ for a day starting at stop $s$, running until an end stop, or for ever if none is reached.

**Return `V`, shape `(S, K)`.**

- Rows of `pi`, `P`, `R` for an end stop are leftovers: they must not change the answer, and an end stop's price is 0 on every sheet.
- `gamma` may be exactly 1. Then every stop is promised to reach an end stop with the lanes the policy uses.
