**Print the value of every meter reading.** A mine has `n` caves, `1` to `n`, with no open tunnels and no gas. Then `q` events happen:

- `1 a b`: a tunnel opens between `a` and `b`. Tunnels are numbered `1, 2, 3, ...` in opening order.
- `2 i`: tunnel `i` (open just before) is closed for ever.
- `3 c g`: a leak of strength `g` in cave `c`. The meters of `c` and of **every** cave reachable from `c` through tunnels open now go up by `g`. Tunnels opened later do not carry this gas.
- `4 c`: read the meter of cave `c`.

A meter never goes down. All events are known in advance.

Write `gasReadings(n, events)` (in Python and C: `gas_readings`) that returns the values of all type `4` events, in order.
