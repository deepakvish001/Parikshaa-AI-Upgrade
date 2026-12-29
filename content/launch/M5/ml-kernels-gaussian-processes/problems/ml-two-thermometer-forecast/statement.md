Predict the temperature at asked hours, with its uncertainty, from readings taken by thermometers of different quality.

Before any reading, the true temperature $f$ at each hour is normal with mean $\mu$, and two hours $a$ and $b$ have covariance

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

Here $s$ is the variance of the true temperature and $\ell$ the length scale in hours. Reading $i$ is $y_i = f(t_i) + e_i$, where $e_i$ is normal with mean 0 and its **own** variance `noise[i]`. All errors are independent of each other and of $f$, and everything is jointly normal.

**Write `forecast(t, y, noise, q, mu, s, ell, extra)`.** `t`, `y` and `noise` are 1-D arrays of length `n`; `q` holds the `m` hours asked for. For each hour in `q`, given the readings, **return three arrays** of length `m`:

1. the mean of the true temperature;
2. the variance of the **true temperature**;
3. the variance of a **new reading** at that hour from a thermometer whose error has variance `extra`.

An hour can occur twice in `t`, and an hour in `q` can also be in `t`. Do not change the inputs.
