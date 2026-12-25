A festival score machine shows one number `v` and has `n` buttons. Each button holds an action, or nothing. Every new value is taken modulo `1000003` and kept from `0` to `1000002`.

**Write the class `Panel`**, built as `Panel p(n)` with all buttons empty:

- `setAdd(b, x)`: pressing `b` turns `v` into `v + x`.
- `setMul(b, x)`: turns `v` into `v * x`.
- `setNeg(b)`: turns `v` into `-v` (so `3` becomes `1000000`).
- `setCount(b)`: a button with its own counter: on its first press it adds `1` to `v`, on the next press it adds `2`, and so on.
- `clearButton(b)`: the button holds nothing.
- `copyButton(a, b)`: `b` becomes a copy of `a`, counter included. Later presses of one do not change the other.
- `bool press(b, v)`: does the action on `v`, or returns `false` and leaves `v` as it is if `b` is empty.
- `save()` remembers all buttons with their counters; `restore()` brings them back. Before any `save`, `restore` empties every button. `v` is never saved.
