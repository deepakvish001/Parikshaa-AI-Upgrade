Before a cricket camp, each of `n` players writes down a jersey number. Every player picks one of the numbers $1, 2, \dots, d$, all equally likely, without looking at what the others wrote. The organiser fears a **match**: two or more players with the same number.

Let $p$ be the chance that there is at least one match among the `n` players.

**Write `shared_jersey(n, d)`.** `n` and `d` are whole numbers. Return two floats:

1. the chance $p$;
2. $\frac{1}{p}$, which says "one camp in how many has a match". If a match is impossible ($p = 0$), return `0.0` here.

Any two players may match, not only the first player with someone else. `d` can be very large, and then $p$ is tiny; the second number must still be right. `n` can also be larger than `d`.

The program around your function reads the cases and prints the results.
