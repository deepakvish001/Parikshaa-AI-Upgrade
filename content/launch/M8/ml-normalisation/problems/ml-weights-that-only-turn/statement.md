A weight vector $w$ feeds a levelling layer, which divides its length away. So the loss $E$ sees only the **direction** of $w$:

$$E(c\, w) = E(w) \quad \text{for every number } c > 0$$

When $w$ has length 1, its gradient has the length `size`, at every direction and at every time. From this one fact and the rule above you can work out how long the gradient is at any other length of $w$, and how it stands to $w$.

Training makes plain steps with weight decay:

$$w \leftarrow w - lr \cdot (\nabla E(w) + decay \cdot w)$$

Many weight vectors are trained side by side with the same `lr`, `decay` and number of steps. Each has its own first length and its own `size`. Find for each vector:

- `length`: its length after `steps` steps;
- `rate`: its effective rate at that moment, $\frac{lr}{\text{length}^2}$. It is the plain rate that would turn a vector of length 1 in the same way;
- `settled`: the one length that a step leaves unchanged. Every start leads towards it in the end.

And find one number for all:

- `turn`: the angle in **degrees** between $w$ before and $w$ after one step, when its length is `settled`. It turns out to be the same for every vector.

**Write `turning_life(lengths, sizes, lr, decay, steps)`.** `lengths` and `sizes` are 1-D float arrays of length $M$. Return the arrays `length`, `rate` and `settled`, each of length $M$, and the number `turn`. Do not change the inputs.

`steps` can be as large as $10^{18}$, and $lr \cdot decay$ as small as $10^{-12}$. The program around your function reads the cases and prints the results.
