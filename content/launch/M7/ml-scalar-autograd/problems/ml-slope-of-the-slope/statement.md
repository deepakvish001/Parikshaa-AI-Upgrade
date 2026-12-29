Compute the value of $f$, its slopes, and its **Hessian-vector product** (second derivatives along one direction $d$) with `n` inputs:

$$h_i = \sum_{j=1}^{n} \frac{\partial^2 f}{\partial x_i \, \partial x_j} \, d_j$$

So $h_i$ says how fast the slope of input `i` changes when all inputs move together along $d$.

$f$ is a **tape**, one node a line, numbered from 0: `leaf 2.5` is a number, `add 0 1` and `mul 0 1` join two earlier nodes, `pow 3 2` is node 3 to the whole power 2 (0 to 4), `tanh 4` and `exp 1` take one node. The first `n` nodes are leaves, the inputs $x$. A later `leaf` is a constant. The last node is $f$.

In the starter's engine **every slope can be an `Entry` itself**, with its own parents. Forward values are ready, and so are `settle()`, `ledger_order`, `replay`, `wipe(entries)` (puts a fresh `0.0` in place of each slope) and `worth(s)` (the plain number of an `Entry` or a float). `+` and `*` take entries and plain numbers.

**Write two things.**

1. The five `push` functions, for `+`, `*`, `**`, `tanh` and `exp`. Each adds `out.slope` times the local slope to each parent's slope. Work with entries, not their `value`, so the slopes are recorded too.
2. `bend(tape, xs, d)`, returning `(f, slopes, h)`: the number $f$, the list of the `n` slopes and the list of the `n` numbers $h_i$.

An input $f$ does not depend on has slope 0 and $h_i = 0$. A power 0 gives 1 and does not change, also when the base is 0. A table of all pairs is too slow for the large tests.
