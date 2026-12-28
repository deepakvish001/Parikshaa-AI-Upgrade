A weather station has readings at some hours, taken with thermometers of different quality. We want the temperature at other hours, and how sure we are.

Before any reading, the true temperature $f$ at each hour is a normal random number with mean $\mu$, and two hours $a$ and $b$ have the covariance

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

Here $s$ is the variance of the true temperature and $\ell$ is the length scale in hours. Reading $i$ is $y_i = f(t_i) + e_i$, where the error $e_i$ is normal with mean 0 and its **own** variance `noise[i]`. All errors are independent of each other and of $f$, and everything is jointly normal.

**Write `forecast(t, y, noise, q, mu, s, ell, extra)`.** `t`, `y` and `noise` are 1-D arrays of length `n`; `q` holds the `m` hours asked for. For each hour in `q`, given the readings, return three arrays of length `m`:

1. the mean of the true temperature;
2. the variance of the **true temperature**;
3. the variance of a **new reading** taken at that hour with a thermometer whose error has variance `extra`.

An hour can occur twice in `t`, and an hour in `q` can also be in `t`. Do not change the inputs. The program around your function reads the cases and prints the results.
