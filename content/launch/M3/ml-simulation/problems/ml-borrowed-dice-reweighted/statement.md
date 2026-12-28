A game club wants to know what happens on average with **fair** dice, but all its recorded games were played with **borrowed** dice that are loaded. The games need not be played again: each one can be given a weight.

For game $i$ we know two natural logs. $g_i$ is the log of the chance of its rolls with fair dice, and $r_i$ the log of their chance with the borrowed dice. A game that fair dice make more often than the borrowed ones should count more:

$$w_i = \frac{\exp(g_i)}{\exp(r_i)}$$

Several things were written down about each game, such as its length or the winner's points. For thing $j$ with value $v_{ji}$ in game $i$, the average with fair dice is guessed by

$$m_j = \frac{\sum_i w_i v_{ji}}{\sum_i w_i}$$

If a few games hold nearly all the weight, the guess rests on those few. The **effective number of games** measures this:

$$E = \frac{\left(\sum_i w_i\right)^2}{\sum_i w_i^2}$$

With equal weights $E$ is the number of games $n$; when one game holds everything, it is 1.

**Write `fair_means(values, log_fair, log_borrowed)`.** `values` has shape `(k, n)`: one row for each thing, one column for each game. The two logs are 1-D arrays of length $n$. Return the array of the $k$ means and the number $E$. Do not change the inputs.

- The logs can be as far from 0 as 5000, so the weights themselves may not fit in a float. Your answers must still be right.
- `log_fair` may hold `-inf`: fair dice can never make that game, so its weight is 0. At least one entry is finite. `log_borrowed` is always finite.

The program around your function reads the cases and prints the results.
