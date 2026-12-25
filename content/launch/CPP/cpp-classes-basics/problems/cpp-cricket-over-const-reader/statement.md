A scorer writes down the balls of several overs. A commentator may look at an over but **must not change it**.

**Write the class `Over`.** A new over has no balls. It has:

- `void bowl(int r)`: records a ball that gave `r` runs. An over holds only `6` balls: after that, `bowl` does nothing.
- `int balls() const`: balls recorded.
- `int runs() const`: their total.
- `int boundaries() const`: balls that gave exactly `4` or exactly `6`.
- `bool maiden() const`: `true` only when all `6` balls are recorded and the total is `0`.

The program around the class is written for you. Its function `report` receives a `const Over&`, so it can call only methods marked `const`.
