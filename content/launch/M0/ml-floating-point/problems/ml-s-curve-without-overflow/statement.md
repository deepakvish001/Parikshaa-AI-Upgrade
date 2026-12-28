A small program gives every child a **score** `x`, any number, large when the child is likely to pass. The **S-curve** (its usual name is **sigmoid**) turns the score into a chance from 0 to 1:

$$s(x) = \frac{1}{1 + \exp(-x)}$$

Here $\exp(z)$ is $e$ multiplied by itself $z$ times, with $e \approx 2.718$. A score of 0 gives 0.5, a large score gives almost 1, a very negative one almost 0.

The trouble is the size of $\exp$. The largest float is about $1.8 \cdot 10^{308}$, and $\exp(710)$ is already larger. That is called **overflow**: NumPy warns and gives `inf`. The other way round, $\exp(-800)$ is too small to store and quietly becomes 0; that is **underflow**, and here it does no harm.

**Write `chance_of_passing(x)`.** `x` is a 1-D array of scores from -10000 to 10000. It may hold floats **or whole numbers** (an integer array). Return a float array of the same length with $s(x)$ for each score. Do not change the input.

**No overflow may happen on the way.** The program around your function calls `np.seterr` so that an overflow, or an invalid step such as `inf / inf`, stops the program with an error instead of a warning. Underflow is allowed.
