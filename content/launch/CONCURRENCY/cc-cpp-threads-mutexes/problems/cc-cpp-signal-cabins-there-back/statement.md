`k` signal cabins stand along a railway line, numbered `0` to `k-1`. Each cabin is run by its own thread. Turns `1` to `m` are rung in order, and the turn travels **there and back**: cabins `0, 1, ..., k-1, k-2, ..., 1, 0, 1, ...`. The two end cabins are not repeated when the direction changes. With one cabin, every turn is its own.

**Write the class `TurnLine`.**
- `TurnLine(int k, int m)` sets up the line.
- `void work(int cabin, const std::function<void(int)>& ring)` is called once by the thread of each cabin. It calls `ring(t)` for every turn `t` of that cabin, and returns when the cabin has no turn left.

`ring(t)` may take a while. Turn `t + 1` must not be rung before `ring(t)` has returned. For each line the program prints the rings in the order they finished, as `t:cabin`. If the line stops for good, it prints `STUCK`.
