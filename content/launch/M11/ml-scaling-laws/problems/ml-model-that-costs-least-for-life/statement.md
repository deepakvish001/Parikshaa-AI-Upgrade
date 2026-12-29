Find the model size with the least compute over its whole life: training once, then answering $T$ tokens.

Its loss follows

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

and it must reach the target loss $L^{*} > E$ exactly. Training costs $6 N D$ flops and every token it later answers costs $2N$ flops, so the whole life costs

$$\text{cost}(N, D) = 6 N D + 2 N T$$

A bigger model needs fewer tokens to reach the target but is dearer to use. $N$ and $D$ are real numbers, and $N$ must leave room for data: $A / N^{\alpha} < L^{*} - E$.

**Write `cheapest_for_life(E, A, alpha, B, beta, target, T)`.** Every argument is a 1-D array with one entry per case; the function solves **all cases at once** and returns five arrays:

1. `log_n`: $\log_{10}$ of the size $N$ with the least cost,
2. `log_d`: $\log_{10}$ of the tokens $D$ it then needs,
3. `log_cost`: $\log_{10}$ of that least cost,
4. `share`: the part of that cost spent on training, $6ND / \text{cost}$,
5. `extra`: how much dearer, as a fraction, the size would be that is best when $T = 0$, used for the same $T$: $\text{cost}(N_0) / \text{cost}(N) - 1$.

The program around your function reads the cases and prints the results.
