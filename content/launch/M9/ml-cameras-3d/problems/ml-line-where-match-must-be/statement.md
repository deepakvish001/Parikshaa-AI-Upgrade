For points clicked in one camera, find their epipolar lines in a second camera and the best matching point.

A camera is `(K, R, t)`. A world place $P$ has camera coordinates $(X, Y, Z) = R P + t$, and its pixel $(u, v)$ satisfies $(u Z, v Z, Z) = K(X, Y, Z)$.

With $p = (u_1, v_1, 1)$ a pixel of photo 1 and $q = (u_2, v_2, 1)$ of photo 2, there is a 3 × 3 matrix $F$, up to a multiple, with $q^\top F p = 0$ for the two pixels of **every** world place. $F p$ is the line $a u + b v + c = 0$ in photo 2, and $F^\top q$ the line in photo 1 for $q$. A pair's misfit is the **Sampson distance**:

$$s(p, q) = \frac{|q^\top F p|}{\sqrt{(F p)_0^2 + (F p)_1^2 + (F^\top q)_0^2 + (F^\top q)_1^2}}$$

Index 0 is the first number of a vector, 1 the second.

**Write `match_cars(first, second, clicks, cars, limit)`.** `first`, `second` are `(K, R, t)` with shapes `(3, 3)`, `(3, 3)`, `(3,)`. `clicks` is `(n, 2)`, `cars` `(m, 2)`. Return:

- the lines `(n, 3)`: `a, b, c` per click, scaled so $a^2 + b^2 = 1$ and $c > 0$;
- the best car, integers `(n,)`: the row of `cars` with smallest $s$, or `-1` if that $s$ is above `limit`;
- the pixel distance in photo 2 from that car to the line, `(n,)`;
- that car's $s$, `(n,)`.

Where the best car is `-1`, both distances are 0. Two clicks may pick the same car. Do not change the inputs.
