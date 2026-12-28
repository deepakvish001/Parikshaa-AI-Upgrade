In a block-printing shop every drop of dye starts at a random place on the table and must end on one point of the pattern. The pattern has `m` points $p_1, \ldots, p_m$ in $d$ dimensions; point $j$ is chosen with a chance proportional to its count $q_j$. A start $x_0$ follows a Gaussian with centre 0 and variance 1 in every direction, chosen apart from the point.

A drop goes from its start $x_0$ to its point $p$ on a **straight road at steady speed**. At time $\tau$, from 0 to 1, it is at

$$x = (1 - \tau) x_0 + \tau p$$

and its velocity is the change of $x$ per unit of time. A simple model guesses the velocity from the place and the time only:

$$u(x, \tau) = A x + \tau b + c$$

with a matrix $A$ and vectors $b$ and $c$. For $n$ drops the loss is the average over the drops of $\|u - v\|^2$, where $v$ is the drop's true velocity and the square adds up all $d$ numbers.

Roads cross, so drops at the same place and time may go different ways. The best answer there is the **average velocity** of all drops that could be at $x$ at time $\tau$, over every start and every point of the pattern.

**Write `road_speed(X0, P, q, pick, tau, A, b, c)`.** `X0` has shape `(n, d)`, `P` shape `(m, d)`, `q` shape `(m,)`, `pick` and `tau` shape `(n,)`: drop `i` goes to `P[pick[i]]`, counted from 0. `A` has shape `(d, d)`, `b` and `c` shape `(d,)`. Return three things:

- the loss, one number;
- its gradient by `A`, shape `(d, d)`, entry `[r, k]` belonging to `A[r, k]`;
- the average velocity at each drop's own place and time, shape `(n, d)`.

Some starts are very far out. Do not change the inputs.
