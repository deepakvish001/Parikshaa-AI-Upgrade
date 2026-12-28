In an X-ray room a scanner sends one reading after another. The screen must show a cleaned value at the very moment each reading arrives, so the filter may use this reading and earlier ones, but **never a later one**.

The filter has $K$ weights $w_0, w_1, \ldots, w_{K-1}$ and a **dilation** $d$: the readings it uses lie $d$ steps apart. The last weight always sits on the reading of this moment, the weight before it on the reading $d$ steps earlier, and so on. For the readings $x_0, x_1, \ldots, x_{n-1}$ the value at time $i$ is

$$y_i = \sum_{j=0}^{K-1} w_j \cdot x_{i - d (K - 1 - j)}$$

A reading before the start of the scan, with an index below 0, counts as 0.

**Write `line_filter(signal, weights, dilation)`.** `signal` and `weights` are 1-D float arrays, `dilation` is a whole number of at least 1. Return a 1-D array with the $n$ values $y_0, \ldots, y_{n-1}$: exactly as many as there are readings. The filter may reach back further than the whole scan. Do not change the inputs.

The program around your function reads the cases and prints the results.
