A chess club's model gives young players a coarse score, and a coach reads the list from the best score down. Some of the `n` players are real talents, here called **hits**. Many players share a score. Between equal scores the order is pure chance: every order inside a tie group is equally likely, and the groups are shuffled independently.

For one finished order let $h_i = 1$ when place $i$ holds a hit and 0 when not, and let $R$ be the number of hits. The average precision in percent is

$$\text{AP} = \frac{100}{R} \sum_{i=1}^{n} h_i \cdot \frac{h_1 + h_2 + \dots + h_i}{i}$$

So the same model gets a different AP each time the list is printed.

**Write `tied_precision(size, hits)`.** Both are 1-D int64 arrays with one entry for each tie group, best score first: group `g` has `size[g]` players and `hits[g]` of them are hits. Return the exact mean of AP over all orders and its exact standard deviation (the root of the mean squared distance from the mean, over all orders; no `n - 1`). When there is no hit at all, return `0, 0`. Do not change the inputs.

Drawing random orders is not exact enough.
