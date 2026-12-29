Compute two learning rate decay schedules at the asked steps.

**Step decay.** `marks` holds step numbers. From each mark on, that step included, the rate is multiplied by `factor`:

$$\text{notched}(s) = \text{base} \cdot \text{factor}^{\,c(s)}$$

$c(s)$ is the number of marks that are at most $s$. Marks come in any order; a mark written twice counts twice.

**Exponential decay.** The rate shrinks a little every step, so that each `span` steps multiply it by `keep`:

$$\text{smooth}(s) = \text{base} \cdot \text{keep}^{\,s / \text{span}}$$

$s / \text{span}$ is an ordinary fraction, not rounded.

**Write `turned_down(base, marks, factor, keep, span, steps)`.** `marks` and `steps` are 1-D integer arrays, the others are numbers. Return two float arrays as long as `steps`: the step-decay rate and the smooth rate at each asked step, in the order asked. Do not change the inputs.

Step numbers go up to `1000000000`, so do not walk through the steps one by one.
