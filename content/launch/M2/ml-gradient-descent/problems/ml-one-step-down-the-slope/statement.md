A model has some numbers it can change, called **weights**. For every weight we know a **slope**: how fast the model's loss (its total mistake) goes up when that weight goes up a little. A positive slope says "a bigger weight is worse". A negative slope says "a bigger weight is better".

We want less loss, so each weight should move **against** its own slope. How far it moves is the slope times one small number, the **rate**, which is the same for all weights:

$$w_{\text{new}} = w - \text{rate} \cdot g$$

Here $w$ is the list of weights and $g$ is the list of their slopes.

**Write `step_down(w, g, rate)`.** `w` and `g` are 1-D float arrays of the same length and `rate` is a float. Return a new float array: the weights after one step. Use the slopes as they are, long or short. The array `w` must hold the same numbers after the call as before, because the team keeps the old weights to go back to; the program prints them to check.

The program around your function reads the cases and prints the results.
