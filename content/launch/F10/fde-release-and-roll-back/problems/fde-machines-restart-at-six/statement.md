Say if a ticket machine is **alive** and if it is **ready** to sell, two different questions.

Four minutes without the bank once made all 62 machines of a metro restart again and again. Now only a machine that is not alive is restarted. One that is not ready shows "please use the next machine".

**Write `health(machine, now, limits)`.** All times are whole seconds. `machine` holds:

- `started`: when the program was started;
- `set_up`: whether it has finished setting itself up;
- `beat`: when its main loop last went round, or `null` for never;
- `leaving`: `true` when an update has asked it to finish and go;
- `links`: the other systems by name, each with `must` (it cannot sell without it) and `ok_at`, when it last answered well, or `null` for never.

Rules:

1. While `set_up` is false, the machine is alive if at most `limits["start"]` seconds have passed since `started`. The beat does not matter yet.
2. Once `set_up` is true, it is alive if the last beat is at most `limits["beat"]` seconds old. `null` is not alive.
3. A link is good if `ok_at` is at most `limits["link"]` seconds old.
4. The machine is ready if it is alive, set up, not leaving, and **every link with `must`** is good.

**Return a dict**: `alive`, `ready`, and `waits_for`, the names of the `must` links that are not good, in alphabetical order. Fill `waits_for` always, even when the machine is not alive.
