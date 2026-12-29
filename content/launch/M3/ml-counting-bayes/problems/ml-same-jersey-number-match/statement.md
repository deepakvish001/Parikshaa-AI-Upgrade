Return the chance that at least two of `n` players pick the same number out of `d`, and its reciprocal.

Each player picks a jersey number from $1, 2, \dots, d$, all equally likely and independently. $p$ is the chance of at least one **match** (any two players, not only the first with another).

**Write `shared_jersey(n, d)`.** `n` and `d` are whole numbers.

**Return two floats:**

1. $p$;
2. $\frac{1}{p}$ ("one camp in how many has a match"), or `0.0` when a match is impossible ($p = 0$).

`d` can be very large, making $p$ tiny; the second number must still be right. `n` can be larger than `d`. The surrounding program reads the cases and prints the results.
