A robot workshop has a round belt with `n` slots, numbered `1` to `n`. Each slot holds one part, and each part has a label. The belt gets `q` commands, one after another:

- `1 k`: the belt turns. The part in slot `i` moves to slot `i + k`. Slot numbers go around: after slot `n` comes slot `1`.
- `2`: the belt is mirrored. The parts of slots `1` and `n` change places, so do slots `2` and `n − 1`, and so on.
- `3 x y`: the arm swaps the parts in slots `x` and `y`.
- `4 x`: a camera looks at slot `x`.

**Print the label seen by every camera look, and after all commands print the labels of slots `1` to `n`.**

Write the function `runBelt` (in Python and C: `run_belt`). It returns what the camera saw and the final belt.
