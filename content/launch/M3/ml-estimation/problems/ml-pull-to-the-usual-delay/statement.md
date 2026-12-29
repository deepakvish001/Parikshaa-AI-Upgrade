For each train, return its MAP delay under a normal prior and its sensitivity to the data.

There are `g` trains, numbered 0 to `g - 1`. The prior of a true delay $\theta$:

$$\text{belief}(\theta) \propto \exp\left(-\frac{(\theta - \text{usual})^2}{2 \cdot \text{spread}^2}\right)$$

A reading $x$ of a train has

$$\text{fit}(x, \theta) \propto \exp\left(-\frac{(x - \theta)^2}{2 \cdot \text{noise}^2}\right)$$

The **believed delay** is the $\theta$ maximising the belief times the fits of all that train's readings. Its **trust** is how many minutes it rises when every reading of that train rises by 1.

**Write `believed_delays(train, delay, g, usual, spread, noise)`.** `train` (integers) and `delay` (floats) are 1-D arrays of length `n`: reading `i` belongs to train `train[i]`.

**Return two float arrays of length `g`:** believed delays and trusts, by train number. A train with no reading: delay `usual`, trust 0. Do not change the inputs.
