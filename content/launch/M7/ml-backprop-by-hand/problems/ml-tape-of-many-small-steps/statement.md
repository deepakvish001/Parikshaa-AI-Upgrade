Evaluate a tape of small array operations and return the gradient of the final output for every input.

Every step makes one new 1-D array and may use **earlier** results (steps numbered from 0):

- `("given", a)`: the array `a`.
- `("add", i, j)`, `("sub", i, j)`, `("mul", i, j)`: results of steps `i` and `j` combined entry by entry; `i` and `j` may be the same.
- `("relu", i)`: $\max(0, v)$ per entry, slope 0 at exactly 0.
- `("tanh", i)`: $\tanh(v)$, slope $1 - \tanh(v)^2$.
- `("scale", i, c)`: every entry times `c`.
- `("sum", i)`: a one-entry array, the sum of all entries.

In `add`, `sub`, `mul` the arrays have equal length, or one has length 1 and is then **spread** over every entry of the other. A result may be used by many later steps, one, or none. The last step has length 1; its number is $L$.

**Write `tape_gradients(steps)`.** **Return $L$ and a list** with one array per `given` step, in tape order: the gradient of $L$ for its entries, same length as `a` (0 where $L$ does not depend on the entry). Do not change the inputs.
