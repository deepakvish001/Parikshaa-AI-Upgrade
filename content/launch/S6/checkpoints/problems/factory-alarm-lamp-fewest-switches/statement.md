A factory alarm lamp is wired as a tree with `n` parts, numbered `1` to `n`. Part `1` feeds the lamp. Every other part `i` feeds into part `up[i]`, where `up[i] < i`.

A part with nothing feeding into it is a **switch**: it gives `1` (on) or `0` (off). Every other part is a box of one of two kinds:

- an `A` box gives `1` only if **all** the parts feeding it give `1`;
- an `O` box gives `1` if **at least one** of them gives `1`.

The lamp shows what part `1` gives. You may only flip switches.

**Find what the lamp shows now, and the smallest number of switches to flip so that it shows the other value.**

Write the function `fewestSwitches(n, up, kind)` (in Python and C: `fewest_switches`). `kind` is a string; character `i` (counting from 1) is `A`, `O`, `0` or `1` for part `i`, where `0` and `1` mean a switch that is off or on.
