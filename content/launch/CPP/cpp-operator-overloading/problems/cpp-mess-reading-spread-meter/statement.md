The hostel mess has `m` fridges. Each has a meter that receives temperature readings one at a time and reports how far apart the recent ones are.

**Write the function object `SpreadMeter`** with these members:
- `SpreadMeter(int k)`: a meter that looks at the last `k` readings.
- `long long operator()(int x)`: takes the reading `x` and returns the largest minus the smallest of the last `k` readings (of all of them while there are fewer than `k`).
- `int operator()() const`: how many readings this meter has taken.

Meters do not share anything. A copy of a meter carries on from the same readings, on its own.
