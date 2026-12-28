Two traffic cameras look at one crossing at the same moment. Someone clicks a car in photo 1. How far away the car is, nobody knows, so in photo 2 it can be at many pixels, but all of them lie on **one straight line**. You must find that line, and then the car in photo 2 that fits it best.

A camera is `(K, R, t)`. A place $P$ of the world has the camera coordinates $(X, Y, Z) = R\,P + t$, and its pixel is $(u, v)$ with $(u Z, v Z, Z) = K\,(X, Y, Z)$. The two cameras have their own `K`, `R` and `t`.

Write a clicked pixel of photo 1 as $p = (u_1, v_1, 1)$ and a car of photo 2 as $q = (u_2, v_2, 1)$. There is a 3 × 3 matrix $F$, fixed up to a multiple, with $q^\top F p = 0$ for the two pixels of **every** place in the world. Then $F p$ holds the numbers $(a, b, c)$ of the line $a u + b v + c = 0$ in photo 2, and $F^\top q$ those of the line in photo 1 that belongs to $q$. How badly a pair fits is its **Sampson distance**, which shares the error between both photos:

$$s(p, q) = \frac{|q^\top F p|}{\sqrt{(F p)_0^2 + (F p)_1^2 + (F^\top q)_0^2 + (F^\top q)_1^2}}$$

The index 0 is the first number of a vector and 1 the second.

**Write `match_cars(first, second, clicks, cars, limit)`.** `first` and `second` are tuples `(K, R, t)` with the shapes `(3, 3)`, `(3, 3)`, `(3,)`. `clicks` has shape `(n, 2)`, `cars` has shape `(m, 2)`. Return four arrays:

- the lines, shape `(n, 3)`: `a, b, c` for each click, scaled so that $a^2 + b^2 = 1$ and $c > 0$;
- the best car, integers of shape `(n,)`: the row of `cars` with the smallest $s$, or `-1` if that $s$ is above `limit`;
- the distance in pixels, in photo 2, from that car to the line, shape `(n,)`;
- the $s$ of that car, shape `(n,)`.

Where the best car is `-1`, both distances are 0. Two clicks may choose the same car. Do not change the inputs.
