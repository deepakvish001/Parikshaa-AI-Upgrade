Write the class `Chart`, a tree of sapling numbers where removing a number also removes **everything hanging below it**.

A new number starts at the top and goes **left** if smaller, **right** if bigger, until it finds an empty place. Each card is a `Node` (given), which owns its two children with `unique_ptr<Node>`.

- `bool add(int x)`: hang `x`. If `x` is already there, change nothing and return `false`.
- `int cut(int x)`: remove card `x` and all below it, and return how many were removed (`0` if absent). The nodes must really be destroyed.
- `int depth(int x)`: the level of `x`; the top card is level `1`; `0` if absent.

The program reads commands and prints the answers and the number of nodes alive.
