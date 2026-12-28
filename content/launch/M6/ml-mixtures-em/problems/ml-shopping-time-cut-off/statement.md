A guard measures how many minutes each shopper stays in a mall. For some shoppers the full time $x$ is **known**. Others were still inside when the guard's shift ended, so for them we only know that the time was **more than** `c` minutes. Each shopper has her own `c`.

We believe that the times follow a normal curve with mean $\mu$ and standard deviation $\sigma$. Taking `c` as the true time, or leaving those shoppers out, makes the mean too small. So we start from a guess and improve it in rounds. One round, from the present $\mu, \sigma$ to the next:

1. For a shopper with time more than $c$, the hidden $x$ follows the present normal curve **restricted to** $x > c$. All expected values $\mathbb{E}$ below use this curve. For a known time, the expected value is just the value itself.
2. The new mean over all $n$ shoppers is
$$\mu' = \frac{1}{n} \sum_i \mathbb{E}[x_i]$$
3. The new variance is taken around the **new** mean, still with the present curve in the expected value:
$$v' = \frac{1}{n} \sum_i \mathbb{E}\left[(x_i - \mu')^2\right]$$
4. If $v'$ is below $10^{-6}$, use $10^{-6}$. Then $\sigma' = \sqrt{v'}$.

After the last round, the **score** of the final curve is the log chance (natural log) of what the guard wrote: the sum of $\log f(x)$ over the known times plus the sum of $\log P(X > c)$ over the others, where $f$ is the normal density.

**Write `fit_cut_times(known, cuts, mu, sigma, rounds)`.** `known` holds the full times and `cuts` the values `c`; both are 1-D float arrays and one of them may be empty. Return the final `mu`, the final `sigma` and the score. Do not change the inputs.

You have NumPy and Python's `math`, which has `math.erfc`. Be careful: a cut may lie 100,000 standard deviations above the present mean, where $P(X > c)$ is far below anything a float can hold, and the answer must still be exact.

The program around your function reads the cases and prints the results.
