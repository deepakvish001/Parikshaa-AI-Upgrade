A phone app for grape farmers near Nashik looks at a leaf and says how likely mildew is. A farmer sprays or waits by that number, so the number must be honest: among all leaves that got about 70 percent, about 70 in 100 should really have mildew.

To check it, cut the range from 0 to 1 into `bins` parts of equal width. Part $k$ (from 0) holds every chance $p$ with

$$\frac{k}{bins} \le p < \frac{k+1}{bins}$$

and the last part also holds $p = 1$. For a part with $n_k \ge 1$ leaves, let $\bar p_k$ be the mean chance the app gave and $r_k$ the share of its leaves that had mildew. The **gap** of the part is $|\bar p_k - r_k|$. Parts with no leaf are skipped. With $n$ leaves in all:

$$\text{expected} = \sum_k \frac{n_k}{n} \, |\bar p_k - r_k| \qquad \text{worst} = \max_k |\bar p_k - r_k|$$

**Write `promise_gaps(chance, sick, bins)`.** `chance` is a 1-D integer array in hundredths of a percent, so `7000` means $p = 0.7$ and `10000` means $p = 1$. `sick` is a 1-D array of 0 and 1. Return three values: the expected gap, the worst gap, and the number of parts that **promise too much**, which means $\bar p_k > r_k$. An exact tie is not too much. One case can have 100,000 leaves and 2,000 parts.

The program around your function reads the cases and prints the results.
