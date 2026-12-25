Before play, players meet in huddles. A huddle starts only when `size` players have arrived, and then the next one can form. Every player is a thread.

**Write the class `Huddle`**, your own `threading.Barrier`. `Huddle(size, make_condition, on_full)` gets `make_condition()`, which gives an object like `threading.Condition()`. Use it for all waiting.

- `arrive()` waits until `size` players are in the current round. It returns the player's place in that round: 0 for the first to arrive, up to `size - 1`. The last one calls `on_full()` once, before anybody of the round leaves.
- `abort()`: every waiting player gets `-1`. The huddle is now broken, and `arrive()` returns `-1` at once.
- `reset()`: every waiting player gets `-1`, and the huddle works again, with an empty round.

New players may arrive before the players of a finished round have woken up.
