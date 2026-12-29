For a flow matching model with straight paths, compute its loss, the gradient by `A`, and the best possible velocity.

**Write `road_speed(X0, P, q, pick, tau, A, b, c)`.** `X0` `(n, d)`: starts; `P` `(m, d)`: pattern points; `q` `(m,)`: counts; `pick`, `tau` `(n,)`: drop `i` goes to `P[pick[i]]` (from 0). `A` `(d, d)`, `b`, `c` `(d,)`.

A drop goes straight at steady speed from start $x_0$ to point $p$; at time $\tau$, from 0 to 1, it is at

$$x = (1 - \tau) x_0 + \tau p$$

and its velocity $v$ is the change of $x$ per unit time. The model guesses

$$u(x, \tau) = A x + \tau b + c$$

The loss is the mean over drops of $\|u - v\|^2$ (summed over all `d`).

Over all starts and points, starts $x_0$ are standard Gaussian (centre 0, variance 1 per direction), and point $j$ is chosen in proportion to $q_j$, independently. The **best velocity** at $(x, \tau)$ is the average velocity of all drops that could be there.

**Return three things:**

- the loss;
- its gradient by `A`, `(d, d)`, entry `[r, k]` for `A[r, k]`;
- the average velocity at each drop's own place and time, `(n, d)`.

Some starts are very far out. Do not change the inputs.
