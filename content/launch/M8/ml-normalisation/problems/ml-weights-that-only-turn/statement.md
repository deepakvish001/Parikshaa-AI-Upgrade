Track the length of weight vectors whose loss depends only on their direction, trained with weight decay.

Because $w$ feeds a normalisation layer,

$$E(c\, w) = E(w) \quad \text{for every number } c > 0$$

When $w$ has length 1, its gradient has length `size`, at every direction and time. From this and the rule above, work out the gradient's length at any other length of $w$, and how it stands to $w$.

Training makes plain steps with weight decay:

$$w \leftarrow w - lr \cdot (\nabla E(w) + decay \cdot w)$$

Many vectors share `lr`, `decay` and the number of steps; each has its own first length and `size`. For each find:

- `length`: its length after `steps` steps;
- `rate`: its effective rate then, $\frac{lr}{\text{length}^2}$;
- `settled`: the one length that a step leaves unchanged, which every start approaches.

And one number for all:

- `turn`: the angle in **degrees** between $w$ before and after one step when its length is `settled`. It is the same for every vector.

**Write `turning_life(lengths, sizes, lr, decay, steps)`.** `lengths` and `sizes` are 1-D float arrays of length $M$. Return arrays `length`, `rate`, `settled` of length $M$, and `turn`. Do not change the inputs. `steps` can be as large as $10^{18}$, and $lr \cdot decay$ as small as $10^{-12}$.
