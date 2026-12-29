Fine-tune layers with smaller rates near the input and a per-layer trust ratio.

There are layers $0, 1, \ldots, m-1$, layer 0 nearest the input. Each is one weight array $w$, with **different shapes** of 1 to 4 axes. The loss of a layer pulls it to a given array `goal` of the same shape, so its gradient is $w - \text{goal}$.

In every step, each layer does this with its own numbers:

- **Push:** $u$ is the gradient plus `decay` times the weights, both from before the step.
- **Layer rate:** the last layer has rate `base`. Every other layer has `fade` times the rate of the layer after it.
- **Trust:** the length of $w$ divided by the length of $u$, at most `cap`. Length is the root of the sum of squares of **all** entries. If either length is exactly 0, the trust is 1.
- **Velocity:** new velocity is `keep` times the old one plus rate times trust times $u$. It is shaped like $w$ and starts at 0.
- **Weights:** subtract the new velocity from $w$.

**Write `tune_layers(weights, goals, steps, base, fade, decay, keep, cap)`.** `weights` and `goals` are lists of $m$ float arrays. Return the list of weight arrays after `steps` steps. Do not change the input arrays.
