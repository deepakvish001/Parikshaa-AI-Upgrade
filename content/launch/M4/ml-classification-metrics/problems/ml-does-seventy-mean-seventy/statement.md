Bin predicted chances and return the expected and worst calibration gaps and the number of overconfident bins.

Among leaves given about 70 percent, about 70 in 100 should really be sick. Cut 0 to 1 into `bins` equal parts. Part $k$ (from 0) holds

$$\frac{k}{bins} \le p < \frac{k+1}{bins}$$

and the last part also holds $p = 1$. For a part with $n_k \ge 1$ leaves, $\bar p_k$ is the mean given chance and $r_k$ the share that were sick. Empty parts are skipped. With $n$ leaves:

$$\text{expected} = \sum_k \frac{n_k}{n} \, |\bar p_k - r_k| \qquad \text{worst} = \max_k |\bar p_k - r_k|$$

**Write `promise_gaps(chance, sick, bins)`.** `chance` is a 1-D integer array in hundredths of a percent (`7000` is $p = 0.7$, `10000` is $p = 1$); `sick` is a 1-D array of 0 and 1.

**Return three values: expected gap, worst gap, and the number of parts that promise too much** ($\bar p_k > r_k$; an exact tie is not).

A case can have 100,000 leaves and 2,000 parts. The surrounding program reads the cases and prints the results.
