From daily cloud and rain marks, compute 2 conditional probabilities.

$$P(\text{rain} \mid \text{cloud}) = \frac{\text{days with cloud and rain}}{\text{days with cloud}}$$

$P(\text{cloud} \mid \text{rain})$ is the same with the two words exchanged. $P(A \mid B)$ means "the chance of A among the days where B is true" (a **conditional** chance).

**Write `rain_and_cloud(cloud, rain)`.** Both are 1-D NumPy arrays of 0 and 1, same length; place `i` is the same day in both.

**Return two numbers: $P(\text{rain} \mid \text{cloud})$, then $P(\text{cloud} \mid \text{rain})$.**

With no cloudy day the first is `-1.0`; with no rainy day the second is `-1.0`. The surrounding program reads the cases and prints the results.
