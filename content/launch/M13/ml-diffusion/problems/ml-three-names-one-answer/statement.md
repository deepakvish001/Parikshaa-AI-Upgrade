A diffusion network may predict the noise, the clean photo or the velocity. Given `x` and one of the three, compute all three.

**Write `all_three(kind, given, x, share)`.** `given` and `x` are float arrays `(N, D)`, `share` `(N,)` is the share $\bar\alpha$ of the photo left, `kind` `(N,)` says what each row of `given` is: `0` noise, `1` clean photo, `2` velocity.

With clean photo $c$, noise $e$, $a = \sqrt{\bar\alpha}$ and $b = \sqrt{1 - \bar\alpha}$:

$$x = a \cdot c + b \cdot e$$

$$v = a \cdot e - b \cdot c$$

At share 0, `x` is pure noise; at share 1, `x` is the clean photo. There something is lost, so follow these rules:

- given the noise and `share < 0.000001`: take the clean photo as all `0`;
- given the clean photo and `1 - share < 0.000001`: take the noise as all `0`;
- in both cases get the velocity from its formula with these values.

**Return three arrays `(N, D)`: noise, clean, velocity.** The given kind comes back unchanged. Do not change the inputs, and never return `nan` or `inf`.
