Write the function object `SpreadMeter`, which takes temperature readings one at a time and reports how far apart the recent ones are.

- `SpreadMeter(int k)`: looks at the last `k` readings.
- `long long operator()(int x)`: take reading `x` and return the largest minus the smallest of the last `k` readings (of all of them while fewer than `k`).
- `int operator()() const`: how many readings this meter has taken.

There are `m` meters, and they share nothing. A copy of a meter carries on from the same readings, on its own.
