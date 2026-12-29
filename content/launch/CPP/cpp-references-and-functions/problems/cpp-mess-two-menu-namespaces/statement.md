Write the namespaces `north` and `south`, and inside `north` the namespace `night`: three mess counters whose billing functions are all named `serve`.

- `north::serve(plates)`: each plate costs `40`, but every fourth plate of the order is free.
- `south::serve(plates)`: each plate costs `30`, plus `15` for the tray once per order. An order of `0` plates costs `0`.
- `north::night::serve(plates)`: each plate costs `45`, and no plate is free.

Each `serve` returns the bill and adds it to its counter's total: `north::total` for `north` and `north::night`, `south::total` for `south`. Both totals start at `0`.

The reading and printing program is written.
