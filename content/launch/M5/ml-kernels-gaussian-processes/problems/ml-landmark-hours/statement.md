A weather station has `n` hourly readings, up to 20000. A table of all pairs of hours would need 3.2 GB, more than the 256 MB we have. So the hours may talk to each other only through `m` chosen **landmark** hours $z_1, \dots, z_m$.

The kernel between two hours is

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

Let $M$ be the `m` by `m` matrix of $k$ between the landmarks, and $k_a$ the vector of $k$ between hour $a$ and each landmark. The covariance between two hours is replaced by

$$q(a, b) = k_a^\top M^{-1} k_b$$

The model is: the readings $y$ at the hours $t$ are jointly normal with mean 0 and covariance $C = Q + v I$. Here $Q$ is the `n` by `n` table of $q$ between the hours of the readings, $v$ is the variance of the reading error, and $I$ is the identity matrix. The true temperature at a new hour $x$ has mean 0, covariance $q(x, t_i)$ with reading $i$, and its **full** variance $k(x, x) = s$. Everything is jointly normal.

**Write `landmark_gp(t, y, z, new, s, ell, v)`.** `t` and `y` have length `n`, `z` length `m`, `new` length `r`. Return three things:

1. the natural logarithm of the density of the readings, $-\frac{1}{2} y^\top C^{-1} y - \frac{1}{2} \log \det C - \frac{n}{2} \log(2 \pi)$;
2. the mean of the true temperature at each new hour, given the readings;
3. its variance at each new hour, given the readings.

The landmarks are at least $0.8 \ell$ apart, so $M$ is safe to work with and nothing is added to its diagonal. Do not change the inputs. The program around your function reads the cases and prints the results.
