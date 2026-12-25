A hostel mess has a north counter and a south counter. Both bills are made by a function called `serve`, and both counters keep a number called `total`, the money collected so far.

**Write the namespaces `north` and `south`, and inside `north` the namespace `night`.**

- `north::serve(plates)`: each plate costs `40`, but every fourth plate of the order is free.
- `south::serve(plates)`: each plate costs `30`, plus `15` for the tray once per order. An order of `0` plates costs `0`.
- `north::night::serve(plates)`: the late window of the north counter. Each plate costs `45`, and no plate is free.

Each `serve` returns the bill and adds it to the total of its counter: `north::total` for `north` and `north::night`, `south::total` for `south`. Both totals start at `0`.

The program that reads the orders and prints is written for you.
