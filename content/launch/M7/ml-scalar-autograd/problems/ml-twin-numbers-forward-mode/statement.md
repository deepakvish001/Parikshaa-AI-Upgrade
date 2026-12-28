A program with `n` inputs and `m` outputs has a table of slopes $J$ with `m` rows and `n` columns:

$$J_{ij} = \frac{\partial \, \text{output}_i}{\partial \, \text{input}_j}$$

There are two ways to fill it. The **reverse** way starts at one output and walks back; one pass gives one row. The **forward** way needs no walk back: every number is a twin, a `value` together with a `rate`. The rate says how fast the value changes when the inputs move in a chosen direction. Each operation makes the value and the rate of its result from those of its parts.

The program is a **tape**, one node a line, numbered from 0. `leaf 2.5` is a number, `add 0 1` and `mul 0 1` join two earlier nodes, `pow 3 2` is node 3 to the whole power 2, and `tanh 4` and `exp 1` take one node. The first `n` nodes are leaves: the inputs. A later `leaf` is a constant and gets no column.

The starter gives the reverse engine (`Entry` with `value`, `slope`, `settle()`, which **adds** slopes and never clears them, and `wipe(entries)`) and `replay(tape, start, constant)`. This runs the tape on the `n` objects in `start`, calls `constant(v)` for each later leaf and returns the list of all nodes.

**Write two things.**

1. The class `Twin` with `+`, `*` (two twins), `**` (a whole number from 0 to 4), `.tanh()` and `.exp()`. `Twin(v)` alone has the rate 0.
2. `slope_table(tape, n, outs)`: `outs` lists the `m` output nodes; a node may be an input and may come twice. Use the way that needs **fewer passes**: forward needs `n`, reverse needs `m`. On a tie go forward. Return `(way, passes, table)`, where `way` is `"forward"` or `"reverse"` and `table` holds `m` rows of `n` numbers.

A power 0 gives the value 1 and does not change, also when the base is 0.
