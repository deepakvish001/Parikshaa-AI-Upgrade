Fill the table of slopes $J$ (`m` outputs by `n` inputs), using the cheaper of forward and reverse mode:

$$J_{ij} = \frac{\partial \, \text{output}_i}{\partial \, \text{input}_j}$$

**Reverse** walks back from one output; one pass gives one row. **Forward** makes every number a twin, a `value` with a `rate` (how fast the value changes when the inputs move in a chosen direction); each operation makes both for its result.

The program is a **tape**, one node a line, numbered from 0. `leaf 2.5` is a number, `add 0 1` and `mul 0 1` join two earlier nodes, `pow 3 2` is node 3 to the whole power 2, and `tanh 4` and `exp 1` take one node. The first `n` nodes are leaves: the inputs. A later `leaf` is a constant and gets no column.

The starter gives the reverse engine (`Entry` with `value`, `slope`, `settle()`, which **adds** slopes and never clears them, and `wipe(entries)`) and `replay(tape, start, constant)`, which runs the tape on the `n` objects in `start`, calls `constant(v)` for each later leaf and returns all nodes.

**Write two things.**

1. The class `Twin` with `+`, `*` (two twins), `**` (a whole number from 0 to 4), `.tanh()` and `.exp()`. `Twin(v)` alone has rate 0.
2. `slope_table(tape, n, outs)`: `outs` lists the `m` output nodes; a node may be an input and may come twice. Use the way that needs **fewer passes**: forward needs `n`, reverse needs `m`. On a tie go forward. Return `(way, passes, table)`, where `way` is `"forward"` or `"reverse"` and `table` holds `m` rows of `n` numbers.

A power 0 gives the value 1 and does not change, also when the base is 0.
