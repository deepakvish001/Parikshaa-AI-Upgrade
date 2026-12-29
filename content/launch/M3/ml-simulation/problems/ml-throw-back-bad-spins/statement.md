Run rejection sampling under a flat lid and return the kept points, acceptance rate and area estimate.

The weight curve on $[a, b]$ is a polynomial that is never negative there (not necessarily area 1):

$$w(x) = c_0 + c_1 x + c_2 x^2 + \dots$$

A flat lid has height $L$. Each spin uses $u$, $v$ from 0 to 1:

$$x = a + (b - a) \cdot u, \qquad h = L \cdot v$$

The spin is **kept** if $h < w(x)$.

**Write `keep_spins(coef, a, b, lid, u, v)`.** `coef` is a 1-D array, $c_0$ first; `u`, `v` are 1-D arrays of length $n$.

**Return three things:**

- `kept`: the kept places $x$ in spin order;
- `rate`: kept divided by $n$;
- `total`: the area under the curve estimated as $L \cdot (b - a)$ times `rate`.

If $w(x) > L$ at **any** spin's place, kept or not, return `None`. Do not change the inputs. The surrounding program reads the cases and prints the results.
