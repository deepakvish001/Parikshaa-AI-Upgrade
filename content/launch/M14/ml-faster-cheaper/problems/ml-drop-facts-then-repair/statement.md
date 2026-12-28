A parcel company's phone app guesses the delivery time of a parcel from `d` facts about it. The guess for a row $x$ is $\sum_j w_j x_j$, with no constant added. The error of the weights $w$ on the `n` known parcels is the mean squared miss:

$$E(w) = \frac{1}{n} \sum_{i=1}^{n} \Big( \sum_{j=1}^{d} w_j X_{ij} - y_i \Big)^2$$

Old phones need a shorter formula. Start with the weights that make $E$ smallest. Then do `cut` **rounds**. In one round:

- For each fact still in use, think of removing it: its weight becomes 0 for good, and **all the other weights still in use change** to the values that make $E$ smallest again. The **rise** of this fact is the new smallest $E$ minus the smallest $E$ before the round.
- Remove the fact with the smallest rise. Rises that are at most `0.0000001` above the smallest one count as equal to it; of these, remove the fact with the **smallest** number.

**Write `trim_weights(X, y, cut)`.** `X` is a float array of shape `(n, d)`, `y` a 1-D float array of length `n`, and `cut` is from 1 to `d`. Return three things: the removed facts in the order they went (counted from 0), the rise of each round, and the final weights, an array of length `d` with 0 at every removed fact. When all facts are gone, all weights are 0. Do not change the inputs.

The columns of `X` are always independent, so the best weights are unique. The largest cases are too big to fit the model again for every fact in every round.

The program around your function reads the cases and prints the results.
