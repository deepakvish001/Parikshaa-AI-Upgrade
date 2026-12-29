**For every event of type 2, find the pass the car has after checkpoint `r`, and how many times it was stopped.** `n` checkpoints stand in a row, and passes are numbered `1` to `k`.

Checkpoint `i` has `a`, `b`, `c`. A car with a pass from `a` to `b` (inclusive) is **stopped** and gets pass `c` instead; it counts as a stop even if it already had `c`. Other cars drive on unchanged.

`q` events:

- `1 i a b c`: checkpoint `i` gets new numbers;
- `2 l r x`: a car with pass `x` drives through `l, l+1, ..., r` in order.

Drives change nothing at the checkpoints.

Write `passTrips(n, k, gates, events)` (in Python and C: `pass_trips`) that returns the two numbers of every drive, in order.
