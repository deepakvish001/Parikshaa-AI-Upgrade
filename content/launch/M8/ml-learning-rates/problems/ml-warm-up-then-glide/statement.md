At the start of training the weights are raw, and a big step can throw them far away. So the learning rate first climbs in a straight line, and then sinks slowly along half a wave.

Steps are counted from 0. The climb takes `warm` steps, and `last` is the number of the last step. For a step $s$ before `warm`:

$$\text{rate}(s) = \text{base} \cdot \frac{s}{\text{warm}}$$

From step `warm` to step `last`, first find how much $p$ of the way down is done, then the rate:

$$p = \frac{s - \text{warm}}{\text{last} - \text{warm}}$$

$$\text{rate}(s) = \text{floor} + (\text{base} - \text{floor}) \cdot \frac{1 + \cos(\pi p)}{2}$$

So step 0 has rate 0, step `warm` has exactly `base`, and step `last` has exactly `floor`. If `warm` is 0 there is no climb: step 0 has rate `base`. After step `last` the rate **stays at `floor`**.

**Write `glide_rates(base, floor, warm, last, steps)`.** `steps` is a 1-D integer array in any order. Return a float array of the same length with the rate at each asked step. The angle is in radians. Do not change `steps`.

The program around your function reads the cases and prints the results.
