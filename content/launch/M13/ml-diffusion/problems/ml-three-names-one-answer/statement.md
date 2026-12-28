A spoiled photo $x$ is made from a clean photo $c$ and noise $e$, number by number. With the share $\bar\alpha$ of the photo's strength that is left, write $a = \sqrt{\bar\alpha}$ and $b = \sqrt{1 - \bar\alpha}$. Then

$$x = a \cdot c + b \cdot e$$

A network that sees `x` may be trained to answer one of three things: the noise $e$, the clean photo $c$, or a mix of both called the velocity

$$v = a \cdot e - b \cdot c$$

Whoever knows `x`, the share and **one** of the three can work out the other two.

At the two ends something is lost. If the share is 0, `x` is pure noise, so `x` and the noise say nothing about the clean photo. If the share is 1, `x` is the clean photo itself and the noise cannot be known from the two. So follow this rule:

- given the noise and `share < 0.000001`: take the clean photo as all `0`;
- given the clean photo and `1 - share < 0.000001`: take the noise as all `0`;
- in both cases get the velocity from its formula with these values.

**Write `all_three(kind, given, x, share)`.** `given` and `x` are float arrays of shape `(N, D)`: `N` photos of `D` numbers. `share` is a float array of shape `(N,)`. `kind` is an integer array of shape `(N,)` that says what the row of `given` is: `0` noise, `1` clean photo, `2` velocity. Return three arrays of shape `(N, D)`: noise, clean, velocity. The kind that was given comes back as it was. Do not change the inputs, and never return `nan` or `inf`.
