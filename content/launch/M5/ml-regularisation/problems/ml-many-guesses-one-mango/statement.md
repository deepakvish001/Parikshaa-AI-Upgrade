A fruit seller wants an app that guesses the weight of a mango from its photo. She has `K` penalties to choose from. For each penalty the model was trained `B` times, each time on another random basket, and every trained model guessed the same `n` mangoes. The scale shakes a little too, so every mango was weighed `R` times.

For penalty $k$ let $g_{b,i}$ be the guess of model $b$ for mango $i$, and let $r_{a,i}$ be reading $a$ of the scale. Write $\bar g_i$ for the mean guess of the `B` models and $\bar r_i$ for the mean of the `R` readings. All means divide by the plain count.

- **Noise**: how much the readings of a mango scatter, $\frac{1}{nR} \sum_{i,a} (r_{a,i} - \bar r_i)^2$. It is the same for every penalty.
- **Squared bias**: how far the mean guess is off, $\frac{1}{n} \sum_{i} (\bar g_i - \bar r_i)^2$.
- **Variance**: how much the models disagree, $\frac{1}{nB} \sum_{i,b} (g_{b,i} - \bar g_i)^2$.
- **Total error**: every guess against every reading of the same mango, $\frac{1}{nBR} \sum_{i,b,a} (g_{b,i} - r_{a,i})^2$.

**Write `split_error(guesses, scale)`.** `guesses` has shape `(K, B, n)` and `scale` has shape `(R, n)`. Return three things: the noise (one number), an array of shape `(K, 3)` with squared bias, variance and total error of each penalty, and the number of the best penalty, counted from 1. The best one has the smallest total error; among all penalties whose total is at most `0.000001` above the smallest, take the first. Do not change the inputs.

`B` and `R` can be so large that an array of every pair of a guess and a reading does not fit in memory.

The program around your function reads the cases and prints the results.
