Rebuild the sampler below from its text. It walks from pure noise to clean points in a handful of steps, and the steps are not equally long.

### Setup

At time $t$ from 0 to 1 a clean point $y$ has become $\alpha_t \cdot y + \sigma_t \cdot z$, where $z$ is Gaussian noise. With two given numbers $\beta_0 \le \beta_1$:

$$\log \alpha_t = -\frac{\beta_1 - \beta_0}{4} \cdot t^2 - \frac{\beta_0}{2} \cdot t$$

$$\sigma_t = \sqrt{1 - \alpha_t^2}$$

$$\lambda_t = \log \frac{\alpha_t}{\sigma_t}$$

Logs are natural. $\lambda_t$ falls strictly when $t$ grows, so each $\lambda$ belongs to exactly one $t$.

The noise model is known exactly here. Clean data come from $K$ groups with centres $\mu_k$, weights $w_k$ (positive; only their ratios matter) and one common spread $s$. With $v = \alpha_t^2 s^2 + \sigma_t^2$, the share of group $k$ at the point $x$ is

$$p_k = \frac{w_k \cdot \exp(-\|x - \alpha_t \mu_k\|^2 / (2v))}{\sum_{j=1}^{K} w_j \cdot \exp(-\|x - \alpha_t \mu_j\|^2 / (2v))}$$

and the predicted noise is

$$\hat{z}(x, t) = \frac{\sigma_t}{v} \cdot \sum_{k=1}^{K} p_k \cdot (x - \alpha_t \mu_k)$$

### Method

**Data prediction.** The solver never uses the noise itself. It asks which clean point the noise stands for:

$$g(x, t) = \frac{x - \sigma_t \cdot \hat{z}(x, t)}{\alpha_t}$$

**Times.** Let $\lambda_a$ be the value at $t = 1$ and $\lambda_b$ the value at $t = t_{\text{end}}$. For $i = 0, \dots, M$ the time $t_i$ is the one whose $\lambda$ is

$$\lambda_i = \lambda_a + (\lambda_b - \lambda_a) \cdot (i / M)^{\rho}$$

**Steps.** The start $x_0$ of the walk is the given noise at $t_0 = 1$; from here on the index counts steps. Write $g_i = g(x_i, t_i)$, $h_i = \lambda_i - \lambda_{i-1}$ and $r_i = h_{i-1} / h_i$. For $i = 1, \dots, M$:

$$x_i = \frac{\sigma_i}{\sigma_{i-1}} \cdot x_{i-1} - \alpha_i \cdot (e^{-h_i} - 1) \cdot D_i$$

The first step has no history: $D_1 = g_0$. From the second step on, one older prediction is reused, so each step still costs one call of the model:

$$D_i = (1 + \frac{1}{2 r_i}) \cdot g_{i-1} - \frac{1}{2 r_i} \cdot g_{i-2}$$

**Last step.** Step $M + 1$ goes from $t_M$ to $t = 0$, where $\sigma = 0$ and $\lambda$ is infinite. There $r$ has no meaning, so this step has no history either: it is the same rule with $D_{M+1} = g_M$, taken in its limit.

### What is reported

The times $t_0, \dots, t_M$; after each of the $M + 1$ steps the mean of the squares of all numbers in all points; the final first point and the final last point.

### Your task

**Write four functions**, each used by a later one:

- `schedule(t, b0, b1)` returns $\alpha_t$, $\sigma_t$ and $\lambda_t$.
- `times(M, b0, b1, t_end, rho)` returns $t_0, \dots, t_M$.
- `data_prediction(X, alpha, sigma, C, w, s)` returns $g$ for every row of `X`; the rows of `C` are the centres.
- `sample(X, C, w, s, M, b0, b1, t_end, rho)` returns the times, the $M + 1$ means and the final points.

The program around them reads the cases and prints the report.
