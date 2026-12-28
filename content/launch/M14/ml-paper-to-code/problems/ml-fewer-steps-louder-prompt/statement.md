An image model turns noise into a picture in a few steps. Pushing the prompt harder gives clearer pictures, but the pixel values run out of their range. The section below, written for this problem, has a cure. Build it from the text.

### Setup

$B$ images are made at once, each a row of $D$ pixels that should end between -1 and 1. Image $b$ is asked to show class $c_b$. The levels $a_1 < a_2 < \ldots < a_S$ say how much picture is left at each step, and $a_{S+1} = 1$ is a clean picture. At level $a$ a noisy image is

$$x = \sqrt{a} \cdot x_0 + \sqrt{1 - a} \cdot \epsilon$$

with the clean image $x_0$ and the noise $\epsilon$. The first $x$, at level $a_1$, is given.

**The network is given.** `network(x, a, bank, keep)` in the starter returns its guess of the noise, shape `(B, D)`. It is a small exact one: it knows only the `N` pictures in `bank`, and for image `b` only those with `keep[b, i]` true. The **conditional** guess $\epsilon_c$ keeps the pictures of the class asked for, the **free** guess $\epsilon_f$ keeps all.

### Method

Do the following for $s = 1, \ldots, S$. Write $a = a_s$ and $a' = a_{s+1}$.

**Guidance.** With the weight $w$,

$$\hat\epsilon = \epsilon_f + w \cdot (\epsilon_c - \epsilon_f)$$

**Clean image.** Solve the formula of the noisy image for $x_0$:

$$\hat x_0 = \frac{x - \sqrt{1 - a} \cdot \hat\epsilon}{\sqrt{a}}$$

**Dynamic threshold.** For **each image alone**, let $u$ be the $q$-quantile of the $D$ values $|\hat x_0|$: sort them, take position $q \cdot (D - 1)$ counted from 0, and between two places interpolate linearly. Then

$$\tau = \max(1, u), \qquad \tilde x_0 = \frac{\text{clip}(\hat x_0, -\tau, \tau)}{\tau}$$

**Noise again.** The clean image has changed, so the old noise no longer belongs to it. The step uses the noise that fits $x$ and $\tilde x_0$ together:

$$\tilde\epsilon = \frac{x - \sqrt{a} \cdot \tilde x_0}{\sqrt{1 - a}}$$

**Step.** With $\eta$ from 0 (no fresh noise) to 1,

$$\sigma = \eta \cdot \sqrt{\frac{1 - a'}{1 - a}} \cdot \sqrt{1 - \frac{a}{a'}}$$

$$x \leftarrow \sqrt{a'} \cdot \tilde x_0 + \sqrt{1 - a' - \sigma^2} \cdot \tilde\epsilon + \sigma \cdot z_s$$

where $z_s$ is given noise of shape `(B, D)`. In the last step $a' = 1$, so $\sigma = 0$ and the new $x$ is $\tilde x_0$ itself; there is no $z_S$.

### What is reported

$\tau$ for every step and image, and the final images.

**Write three functions.** `threshold(x0, q)` returns $\tilde x_0$ and the array of the `B` values $\tau$. `step(x, eps, a, a_next, eta, z, q)` starts from the guided noise and returns the new $x$ and $\tau$. `generate(x, levels, bank, kinds, want, w, eta, q, noise)` returns the array of $\tau$ of shape `(S, B)` and the final images. `kinds` holds the class of each bank picture, `want` the class asked for by each image, and `noise` has shape `(S - 1, B, D)`; give `step` zeros in the last step. Do not change the inputs.
