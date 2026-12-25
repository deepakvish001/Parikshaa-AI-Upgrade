A long city road has `n` checkpoints in a row, numbered `1` to `n`. Every car carries a pass with a number from `1` to `k`.

Checkpoint `i` has three numbers `a`, `b` and `c`. If a car comes with a pass from `a` to `b` (both included), the guard **stops** it, takes the pass and gives pass `c` instead. This counts as a stop even when the car already had pass `c`. A car with any other pass drives on and keeps its pass.

There are `q` events, in order:

- `1 i a b c`: checkpoint `i` gets the new numbers `a`, `b`, `c`;
- `2 l r x`: a car with pass `x` drives through checkpoints `l, l+1, ..., r` in this order.

**For every event of type 2, find the pass the car has after checkpoint `r`, and how many times it was stopped.** A drive takes no time and changes nothing at the checkpoints.

Write the function `passTrips(n, k, gates, events)` (in Python and C: `pass_trips`) that returns the two numbers of every drive, in order.
