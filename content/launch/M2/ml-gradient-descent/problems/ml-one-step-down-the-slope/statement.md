Apply one gradient descent step and return the new weights.

The **slope** of a weight says how fast the loss grows when it goes up a little. Each weight moves **against** its slope, by the slope times the **rate**:

$$w_{\text{new}} = w - \text{rate} \cdot g$$

Here $w$ is the list of weights and $g$ their slopes.

**Write `step_down(w, g, rate)`.** `w` and `g` are 1-D float arrays of the same length; `rate` is a float.

**Return a new float array: the weights after one step.** Use the slopes as they are. `w` must hold the same numbers after the call as before: the program prints them to check. The surrounding program reads the cases and prints the results.
