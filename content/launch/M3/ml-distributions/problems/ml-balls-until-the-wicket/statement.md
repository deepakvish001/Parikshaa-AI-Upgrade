For balls until the first wicket, return probabilities, the mean and the fewest balls for each target chance.

Each ball takes a wicket with chance $p$ ($0 < p \le 1$), independently. $K$ is the number of the first wicket ball (1 for the first ball). Asked:

- $P(K = k)$
- $P(K > k)$
- the mean of $K$ (the wicket ball included)
- for a chance $q$, the **fewest** $n \ge 1$ with

$$P(K \le n) \ge q - 10^{-12}$$

**Write `wicket_waits(p, k, q)`.** `p` is a float, `k` a 1-D integer array of ball numbers from 1, `q` a 1-D float array.

**Return four things: the array of $P(K = k_i)$, the array of $P(K > k_i)$, the mean, and an integer array of the fewest balls for each `q`.** Do not change the inputs.

`p` can be very small, so the fewest balls can be several lakh. `p` can be 1: every ball takes a wicket.
