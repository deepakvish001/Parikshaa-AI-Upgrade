A trained network gets a new task. Its layers near the input already know useful things, so they should change little. The last layer is new and may change a lot. Also, no layer should be thrown far away by one step just because its push is large next to its own weights.

The network has layers $0, 1, \ldots, m-1$; layer 0 is nearest to the input. Each layer is one array of weights $w$, and the arrays have **different shapes**, with 1 to 4 axes. To keep the exercise small, the loss of a layer pulls its weights to a given array `goal` of the same shape, so its gradient is $w - \text{goal}$.

In every step, each layer does the following with its own numbers.

- **Push:** $u$ is the gradient plus `decay` times the weights, both taken before the step.
- **Rate of the layer:** the last layer has the rate `base`. Every other layer has `fade` times the rate of the layer after it.
- **Trust:** the length of $w$ divided by the length of $u$, but at most `cap`. The length of an array is the root of the sum of the squares of **all** its entries. If one of the two lengths is exactly 0, the trust is 1.
- **Velocity:** the new velocity is `keep` times the old velocity plus rate times trust times $u$. It has the shape of $w$ and starts at 0.
- **Weights:** the new velocity is subtracted from $w$.

**Write `tune_layers(weights, goals, steps, base, fade, decay, keep, cap)`.** `weights` and `goals` are lists of $m$ float arrays. Return the list of the weight arrays after `steps` steps. Do not change the input arrays.
