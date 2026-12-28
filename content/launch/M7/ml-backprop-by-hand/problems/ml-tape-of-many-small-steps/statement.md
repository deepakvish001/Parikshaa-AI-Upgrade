Any network, however strange, is a list of small steps. We write them down on a **tape** in the order in which they run. Every step makes one new array, 1-D, and may use the results of **earlier** steps. The steps are numbered from 0.

- `("given", a)`: the result is the array `a` itself.
- `("add", i, j)`, `("sub", i, j)`, `("mul", i, j)`: the result of step `i` plus, minus or times the result of step `j`, entry by entry. `i` and `j` may be the same step.
- `("relu", i)`: $\max(0, v)$ for every entry $v$; its slope at exactly 0 is 0.
- `("tanh", i)`: $\tanh(v)$ for every entry; its slope is $1 - \tanh(v)^2$.
- `("scale", i, c)`: every entry times the fixed number `c`.
- `("sum", i)`: an array with one entry, the sum of all entries.

In `add`, `sub` and `mul` the two arrays have the same length, or one of them has length 1. A length of 1 is then **spread**: its single number is used with every entry of the other array.

A result may be used by many later steps, by one, or by none. The last step always has length 1; its number is the output $L$.

**Write `tape_gradients(steps)`.** `steps` is a list of tuples as above. Return $L$ and a list with one array for every `given` step, in the order of the tape: the gradient of $L$ with respect to its entries, with the same length as `a`. An entry on which $L$ does not depend has the gradient 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
