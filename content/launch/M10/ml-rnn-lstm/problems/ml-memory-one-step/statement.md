Make the new **state** of a simple RNN from the new word and the old state. The state is a short list of numbers: the network's memory of all it has heard so far.

One step takes the new word $x$ and the old state $h$:

$$h' = \tanh(x W + h U + b)$$

- $x$ is a row of `d` numbers for the word;
- $h$ is a row of `k` numbers for the old state;
- $W$ turns the word into `k` numbers, and $U$ turns the old state into `k` numbers;
- $b$ is a row of `k` numbers, the bias.

$\tanh$ works on each number alone and keeps it between -1 and 1.

**Write `remember_step(x, h, W, U, b)`.** It does this step for `n` announcements at once. The shapes are: `x` is `(n, d)`, `h` is `(n, k)`, `W` is `(d, k)`, `U` is `(k, k)` and `b` is `(k,)`. Row `i` of `x` belongs to row `i` of `h`, and all rows use the same `W`, `U` and `b`. **Return the new states, shape `(n, k)`.** Do not change the inputs.

The program around your function reads the cases and prints the results.
