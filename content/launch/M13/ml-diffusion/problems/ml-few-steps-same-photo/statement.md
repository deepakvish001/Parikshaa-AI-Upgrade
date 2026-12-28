A photo shop restores old photos with a noise model trained for `T` days. Asking the model on every day is slow, and the customer is waiting. So we ask it only on `K` of the days and jump over the rest.

**The days.** The stops are

$$d_j = \left\lceil \frac{j \cdot T}{K} \right\rceil, \quad j = K, K-1, \ldots, 1$$

($\lceil \cdot \rceil$ rounds up to a whole number). So the first stop is day `T`. After the last stop, $d_1$, comes the clean photo, which is day 0.

**One jump.** The share of the photo's strength left after day $t$ is $s_t$, and $s_0 = 1$. A jump goes from day $a$ to an earlier day $b$, with the photos $x$ of day $a$:

- The model guesses the noise, $e = \text{guess}(x, a)$. If that guess is right, the clean photo is

$$g = \frac{x - \sqrt{1 - s_a} \cdot e}{\sqrt{s_a}}$$

- Every photo has its own knob $\eta$ from 0 to 1, which says how much of its noise is made fresh. The spread of the fresh part is

$$\sigma = \eta \cdot \sqrt{\frac{1 - s_b}{1 - s_a}} \cdot \sqrt{1 - \frac{s_a}{s_b}}$$

- The photo of day $b$ is made of three parts: $\sqrt{s_b}$ times the clean guess, **some multiple of the old noise guess** $e$, and $\sigma$ times fresh noise $z$. Old and fresh noise together must have variance exactly $1 - s_b$, as any photo of day $b$ has. The two are independent, and $e$ and $z$ both count as noise of variance 1. Work out the multiple; it is not negative.

The clean guess is not clipped here. The model is ready in the starter: `guess_noise(x, day, T, A, c)` returns `x @ A + day / T * c`, where `day` is the real day of the photo.

**Write `few_steps(x, A, c, share, K, eta, noise)`.** `x` has shape `(N, D)`, the photos of day `T`. `A` has shape `(D, D)`, `c` shape `(D,)`. `share` has shape `(T,)`, and `share[0]` belongs to day 1. `eta` has shape `(N,)`. `noise` has shape `(K, N, D)`: `noise[0]` is the fresh noise of the first jump, `noise[1]` of the second, and so on. Return the clean photos, shape `(N, D)`. Do not change the inputs.
