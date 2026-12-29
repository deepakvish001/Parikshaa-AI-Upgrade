Find the best split of one tree node when it may look at **only a few features**, as in a random forest.

`X` has shape `(n, p)`, `y` holds the `n` costs. The features come in a shuffled `order`; the node goes through them from the start:

- A feature with the same value for all `n` rows cannot cut. It is passed over and **does not count**.
- Every other feature is looked at and counts as one.
- The node stops after looking at `m` features, or when the order is used up.

Only the features looked at may cut. A cut puts a row left when `x <= threshold`, else right. The thresholds of a feature are the midpoints between neighbouring **different** values of its column. The best cut has the largest **fall**:

$$\text{fall} = V - \frac{n_L}{n} V_L - \frac{n_R}{n} V_R$$

$V$, $V_{L}$, $V_{R}$ are the variances of the costs in the node, left and right (`ddof = 0`), and $n_L$, $n_R$ the counts.

**Write `best_of_few(X, y, order, m)`.** **Return the feature, the threshold, the fall, and how many entries of `order` were turned over**, the passed ones too. Falls less than `1e-9` below the largest count as equal to it; among them take the smallest feature number, then the smallest threshold. A best fall of 0 is still a cut. If all features are constant, return `-1`, `0.0`, `0.0` and `p`. Do not change the inputs.
