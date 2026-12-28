A scooter repair shop grows a tree that guesses the repair cost. In one node there are `n` scooters. `X` has shape `(n, p)`: one column per feature, such as age or kilometres. `y` holds the `n` repair costs.

To make its trees differ, the shop lets each node look at **only a few features**. The features come in a shuffled `order`. The node goes through them from the start:

- A feature with the same value for all `n` scooters cannot cut anything. It is passed over and **does not count**.
- Every other feature is looked at and counts as one.
- The node stops as soon as it has looked at `m` features, or when the order is used up.

Only the features it looked at may cut. A cut puts a scooter left when `x <= threshold`, and else right. The thresholds of a feature are the midpoints between two neighbouring **different** values of its column. The best cut has the largest **fall**:

$$\text{fall} = V - \frac{n_L}{n} V_L - \frac{n_R}{n} V_R$$

$V$, $V_{L}$ and $V_{R}$ are the variances of the costs in the node, on the left and on the right (squared distances divided by the count, `ddof = 0`), and $n_L$, $n_R$ are the counts on the two sides.

**Write `best_of_few(X, y, order, m)`.** Return the feature, the threshold, the fall, and how many entries of `order` were **turned over**, the passed ones too. Falls that are less than `1e-9` below the largest count as equal to it; among them take the smallest feature number, then the smallest threshold. A best fall of 0 is still a cut. If all features are constant, return `-1`, `0.0`, `0.0` and `p`. Do not change the inputs.
