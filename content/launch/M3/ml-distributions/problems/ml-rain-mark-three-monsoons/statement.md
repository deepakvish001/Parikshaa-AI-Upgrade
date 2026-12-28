A dam office knows several kinds of monsoon: dry, usual, wet and so on. Within kind $j$ the season's rain, in cm, follows a bell curve with its own `means[j]` and `sds[j]` (standard deviation). Nobody knows the kind of next year's monsoon. Past years give each kind a whole-number **weight**, and its chance is its weight divided by the sum of all weights.

So the chance that next year's rain is at most $x$ cm is

$$F(x) = \sum_j \frac{w_j}{W} \cdot \Phi\left(\frac{x - \text{means}_j}{\text{sds}_j}\right), \quad W = \sum_j w_j$$

Here $w_j$ is the weight of kind $j$, and $\Phi(z)$ is the chance that a value from the bell with mean 0 and sd 1 is at most $z$.

For a chance $q$ the office wants the **rain mark**: the $x$ with $F(x) = q$. There is exactly one such $x$ for every $q$ between 0 and 1.

**Write `rain_marks(weights, means, sds, chances)`.** The first three are 1-D arrays of the same length, `weights` with whole numbers. `chances` is a 1-D float array of many values of $q$, in any order, perhaps with repeats. Return the array of their rain marks, in the same order. The model may give a mark below 0; return it as it is. Do not change the inputs.

The starter has a ready function `bell_cdf(z)`, which gives $\Phi$ for every number of an array of any shape. It takes about 0.1 second for a million numbers, but every call also costs a little by itself. There can be 40000 chances, so work on all of them together.
