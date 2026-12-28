A studio keeps old photos as rows of numbers, one number a pixel. To save space it uses two small programs. The **encoder** turns the `d` pixels of a photo into only `k` numbers, called its **code**. The **decoder** turns the code back into `d` pixels. The pair is called an **autoencoder**. The rebuilt photo is close to the old one, but not always equal.

Here both programs are plain weighted sums. For a photo $x$, with $m$ the average photo:

$$z_j = \sum_{p=1}^{d} (x_p - m_p) \cdot E_{pj}$$

$$\hat{x}_p = m_p + \sum_{j=1}^{k} z_j \cdot D_{jp}$$

$z_j$ is the `j`-th number of the code, $\hat{x}_p$ is pixel `p` of the rebuilt photo, $E$ holds the encoder's weights and $D$ the decoder's.

**Write `squeeze_and_rebuild(X, m, E, D)`.** The inputs are float arrays: `X` has shape `(n, d)`, one photo a row; `m` has shape `(d,)`; `E` has shape `(d, k)`; `D` has shape `(k, d)`. Return three things:

- the rebuilt photos, shape `(n, d)`;
- the error of every photo, shape `(n,)`: the mean over its `d` pixels of the squared difference between the rebuilt and the old pixel;
- how many numbers the studio saves, a whole number. Before, it stored all of `X`. Now it stores the `n` codes, and also `D` and `m` once, because no photo can be rebuilt without them. `E` is thrown away. The answer is negative when the new way needs more.

The program around your function reads the cases and prints the results.
