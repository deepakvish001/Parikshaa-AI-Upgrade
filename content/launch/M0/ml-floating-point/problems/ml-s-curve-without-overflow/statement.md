Return the sigmoid of every score in an array, without any overflow on the way.

The **sigmoid** (S-curve) turns a score `x` into a chance from 0 to 1:

$$s(x) = \frac{1}{1 + \exp(-x)}$$

A score of 0 gives 0.5, a large one almost 1, a very negative one almost 0.

The trouble is $\exp$ ($e \approx 2.718$ to a power). The largest float is about $1.8 \cdot 10^{308}$, and $\exp(710)$ is larger: that is **overflow**, and NumPy gives `inf`. $\exp(-800)$ is too small to store and becomes 0: that is **underflow**, harmless here.

**Write `chance_of_passing(x)`.** `x` is a 1-D array of scores from -10000 to 10000. It may hold floats **or whole numbers** (an integer array).

**Return a float array of the same length with $s(x)$ for each score.** Do not change the input.

**No overflow may happen on the way.** The surrounding program uses `np.seterr` so that an overflow, or an invalid step such as `inf / inf`, stops the program with an error. Underflow is allowed.
