On the map of a new colony every lane runs straight along one direction, and nobody can cut across a plot. A place on the map is a list of `d` numbers in metres: for example how far east, how far north and how high up. To go from one place to another you walk the full difference in each direction, one after the other.

The length of such a walk is called the **Manhattan distance**. From the shop $s$ to home number $i$, whose numbers are $h_{i1}, \ldots, h_{id}$, it is

$$w_i = \sum_{j=1}^{d} |h_{ij} - s_j|$$

Here $|h_{ij} - s_j|$ is the size of the difference without its sign, and $j$ runs over the `d` directions.

**Write `lane_walks(shop, homes)`.** `shop` is a 1-D float array of length `d`. `homes` is a 2-D float array with `n` rows and `d` columns, **one home in each row**. Return a 1-D array of length `n`: the walk from the shop to each home, in the order of the rows. A home at the shop itself has walk 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
