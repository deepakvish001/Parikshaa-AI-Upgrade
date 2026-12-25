A farm hangs the numbers of its saplings in a chart shaped like a tree. A new number starts at the top. At each card it goes **left** if it is smaller and **right** if it is bigger, until it finds an empty place. When a disease strikes a sapling, its card is torn off **together with every card hanging below it**.

Each card is a `Node` (given), and a `Node` owns its two children with `unique_ptr<Node>`.

**Write the class `Chart`.**

- `bool add(int x)` hangs `x`. If `x` is already on the chart, nothing changes and it returns `false`.
- `int cut(int x)` removes card `x` and everything below it, and returns how many cards were removed (`0` if `x` is not there). The nodes must really be destroyed.
- `int depth(int x)` returns the level of `x`: the top card is level `1`; `0` if `x` is not there.

The program around the class reads the commands and prints the answers and the number of nodes alive.
