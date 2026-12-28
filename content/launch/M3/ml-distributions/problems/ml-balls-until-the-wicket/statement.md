A bowler takes a wicket on each ball with chance $p$ ($0 < p \le 1$), and no ball changes the chance of another. She bowls until her first wicket. Let $K$ be the number of that ball: 1 if the very first ball takes it.

Four things are asked:

- $P(K = k)$: the first wicket falls exactly on ball $k$.
- $P(K > k)$: the first $k$ balls bring no wicket.
- The mean of $K$: the average number of balls, the wicket ball included.
- For a chance $q$: the **fewest balls** $n \ge 1$ after which she has taken a wicket with chance at least $q$. Floats are not exact, so being short by at most $10^{-12}$ still counts:

$$P(K \le n) \ge q - 10^{-12}$$

**Write `wicket_waits(p, k, q)`.** `p` is a float, `k` a 1-D integer array of ball numbers from 1 up, `q` a 1-D float array. Return four things in this order: an array with $P(K = k_i)$, an array with $P(K > k_i)$, the mean, and an integer array with the fewest balls for each place of `q`. Do not change the inputs.

`p` can be very small, so the fewest balls can be several lakh. `p` can also be 1: every ball takes a wicket.
