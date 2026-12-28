A help desk has a trained layer with a big matrix `W`. To teach it the desk's own questions, nobody touches `W`. Two thin matrices `A` and `B` are put beside it, and only these are trained.

- `W` has shape `(out, in)`, `A` has shape `(r, in)` and `B` has shape `(out, r)`.
- For one input column $x$ the layer gives

$$y = W x + \frac{\alpha}{r} B A x$$

where $\alpha$ is a whole number, `alpha`, that sets the strength of the fix.

When training is over, the fix can be folded into one matrix of the old shape, and `A` and `B` are thrown away:

$$M = W + \frac{\alpha}{r} B A$$

**Write `small_fix(W, A, B, alpha, X)`.** `X` has shape `(n, in)`: each **row** is one input $x$. Return four things in this order:

1. `Y`, shape `(n, out)`: row `i` is the output $y$ for row `i` of `X`;
2. `M`, shape `(out, in)`;
3. how many numbers are trained: all the numbers in `A` and `B` together;
4. the rank of the product `B A`: how many of its rows are independent, 0 if the product is all zeros.

`A` and `B` hold whole numbers here, so the rank is never in doubt. Do not change the inputs.

The program around your function reads the cases and prints the results.
