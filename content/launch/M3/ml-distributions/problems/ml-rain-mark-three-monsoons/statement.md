For each chance `q`, find the value where the mixture's CDF equals `q`.

Kind $j$ of monsoon has rain (cm) normal with `means[j]` and `sds[j]`, and weight $w_j$ (whole number). The chance of at most $x$ cm is

$$F(x) = \sum_j \frac{w_j}{W} \cdot \Phi\left(\frac{x - \text{means}_j}{\text{sds}_j}\right), \quad W = \sum_j w_j$$

with $\Phi$ the standard normal CDF. The **rain mark** for $q$ is the $x$ with $F(x) = q$, exactly one for every $q$ between 0 and 1.

**Write `rain_marks(weights, means, sds, chances)`.** The first three are 1-D arrays of the same length, `weights` whole numbers. `chances` is a 1-D float array of $q$ values, any order, maybe repeated.

**Return the array of rain marks, in the same order.** A mark below 0 is returned as it is. Do not change the inputs.

`bell_cdf(z)` in the starter gives $\Phi$ for an array of any shape; a million numbers take about 0.1 second, but each call also costs a little. There can be 40000 chances, so work on all together.
