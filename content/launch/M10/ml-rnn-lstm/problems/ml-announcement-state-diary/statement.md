A bus depot records its announcements, and a small network reads each one from the first word to the last. The team wants a diary: what was the network's memory, its **state**, after every single word?

At time $t$ the state is made from the word of that time and the state just before it:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad t = 1, \dots, T$$

$x_t$ is the word at time $t$ (`d` numbers), $h_t$ is the state after it (`k` numbers), $W$ and $U$ are the weights for the word and for the old state, and $b$ is the bias. The same $W$, $U$ and $b$ are used at every time. $h_0$ is given.

**Write `state_diary(X, h0, W, U, b)`.** The shapes are: `X` is `(n, T, d)`, that is announcement, time, number; `h0` is `(n, k)`, one starting state for each announcement; `W` is `(d, k)`; `U` is `(k, k)`; `b` is `(k,)`. Return all states $h_1$ to $h_T$ in one array of shape `(n, T, k)`: announcement first, then time. $h_0$ is **not** part of the answer. Do not change the inputs.

The program around your function reads the cases and prints the results.
