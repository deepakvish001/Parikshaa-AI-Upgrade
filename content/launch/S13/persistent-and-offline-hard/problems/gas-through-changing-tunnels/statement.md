A mine has `n` caves, numbered `1` to `n`. At first no tunnel is open and no cave has any gas. Then `q` events happen, one after another:

- `1 a b`: a new tunnel is opened between the caves `a` and `b`. The tunnels get the numbers `1, 2, 3, ...` in the order in which they are opened.
- `2 i`: tunnel number `i` is closed for ever. It is open just before this event.
- `3 c g`: a gas leak of strength `g` happens in cave `c`. The meter of cave `c` and the meter of **every** cave that can be reached from `c` through tunnels open at this moment go up by `g`. The leak is over at once: tunnels opened later do not carry this gas on.
- `4 c`: the safety officer reads the meter of cave `c`.

A meter never goes down, also when tunnels are closed.

**Print the value of each reading.** All events are known before the work starts, so you may read the whole input first.

Write the function `gasReadings(n, events)` (in Python and C: `gas_readings`) that returns the values of all events of type `4`, in order.
