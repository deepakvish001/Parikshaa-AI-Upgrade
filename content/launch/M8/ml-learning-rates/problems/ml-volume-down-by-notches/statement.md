The learning rate is the size of a training step. Think of a volume knob: loud at the start of the evening, softer later. There are two ways to turn it down from the same `base`.

**By notches.** A list `marks` holds step numbers. From each mark on, the mark's own step included, the rate is multiplied by `factor`:

$$\text{notched}(s) = \text{base} \cdot \text{factor}^{\,c(s)}$$

Here $c(s)$ is the number of marks that are at most $s$. The marks come in any order. A mark written twice counts twice.

**Smoothly.** The rate shrinks a little at every step, so that each `span` steps multiply it by `keep`:

$$\text{smooth}(s) = \text{base} \cdot \text{keep}^{\,s / \text{span}}$$

The power $s / \text{span}$ is an ordinary fraction, it is not rounded.

**Write `turned_down(base, marks, factor, keep, span, steps)`.** `marks` and `steps` are 1-D integer arrays, the others are numbers. Return two float arrays as long as `steps`: the notched rate and the smooth rate at each asked step, in the order asked. Do not change the inputs.

Step numbers go up to `1000000000`, so do not walk through the steps one by one. The program around your function reads the cases and prints the results.
