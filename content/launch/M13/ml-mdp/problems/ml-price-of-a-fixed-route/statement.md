A milk van goes from stop to stop. Its rule book is fixed: at stop $s$ the driver takes lane $a$ with chance $\pi_{s,a}$ (he rolls a die, so that no lane is used up). Lane $a$ then brings him to stop $s'$ with chance $P_{s,a,s'}$, because some lanes are closed on some days.

The owner keeps `K` sheets at once: rupees earned, litres spilled, minutes lost, and so on. Taking lane $a$ at stop $s$ writes the number $R_{s,a,k}$ on sheet $k$. What is written one trip later counts only $\gamma$ times as much, two trips later $\gamma^2$ times, and so on.

At an **end** stop the day is over: nothing more is written on any sheet.

The price $V_{s,k}$ is the expected total on sheet $k$, with these discounts, for a day that starts at stop $s$ and goes on until an end stop, or for ever if none is reached.

**Write `route_price(pi, P, R, end, gamma)`.** `pi` has shape `(S, A)`, `P` shape `(S, A, S)`, `R` shape `(S, A, K)`, and `end` is an array of 0 and 1 with a 1 for an end stop. Return `V` with shape `(S, K)`.

- The rows of `pi`, `P` and `R` that belong to an end stop are leftovers from an old book: they must not change the answer, and the price of an end stop is 0 on every sheet.
- `gamma` may be exactly 1. Then it is promised that from every stop the van can reach an end stop with the lanes the rule book uses.

The program around your function reads the cases and prints the results.
