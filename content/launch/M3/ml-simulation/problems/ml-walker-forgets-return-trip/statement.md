A food delivery app wants made-up kitchen waiting times to test its screens. A wait of $x > 0$ minutes should come up in proportion to

$$p(x) = x^{a} \cdot e^{-b x}$$

Nobody knows a direct way to draw such times, so a program **walks** from wait to wait. Standing at $x$, one step does this:

1. It makes a proposal $y = x \cdot e^{s z}$, where $z$ is a draw from the standard normal distribution.
2. It moves to $y$ when the coin $u$, a uniform number between 0 and 1, is smaller than the move chance $A(x, y)$. Otherwise it stays at $x$.

Let $q(x, y)$ be the density with which the proposal from $x$ lands on $y$. The move chance must keep every pair of waits in balance, with as much traffic one way as the other:

$$p(x) \cdot q(x, y) \cdot A(x, y) = p(y) \cdot q(y, x) \cdot A(y, x)$$

Among all chances from 0 to 1 that do so, $A$ is the **largest** possible one.

**The trouble.** The starter holds a program that runs without errors but is wrong. With $a = 2$, $b = 1$, $s = 1$ the average wait should be 3 minutes. After 200,000 steps the program reports about 1.93, and its list holds only about 125,000 waits.

**Repair `walk(x0, s, a, b, z, u)`.** The walk starts at `x0`. `z` and `u` are arrays of length `n`; step `i` uses `z[i]` and `u[i]`. Return an array of `n` floats: where the walker stands after each step. The start itself is not in the list. Do not change the inputs.

The program around your function prints a short summary of the list.
