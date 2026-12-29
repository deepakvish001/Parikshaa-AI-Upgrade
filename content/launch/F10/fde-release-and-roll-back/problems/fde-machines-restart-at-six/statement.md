At six in the evening the bank's line was down for four minutes. All 62 ticket machines of the metro restarted, and restarted again, until the bank was back. Passengers lost the coins they had just put in, and even cash tickets could not be sold.

On each machine a small program, the keeper, used to ask one question: "Are you well?" Now it asks two:

- **alive**: is the program itself still moving? If not, the keeper **restarts** it.
- **ready**: can it sell a ticket now? If not, the screen says "please use the next machine". Nothing is restarted.

**Write `health(machine, now, limits)`.** All times are whole seconds. `machine` holds:

- `started`: when the program was started; `set_up`: whether it has finished setting itself up;
- `beat`: when its main loop last went round, or `null` if it never did;
- `leaving`: `true` when an update has asked it to finish and go;
- `links`: a dict of the other systems by name, each with `must` (it cannot sell without it) and `ok_at`, when that system last answered well, or `null` for never.

The rules:

1. While `set_up` is false, the machine is alive for as long as at most `limits["start"]` seconds have passed since `started`. The beat does not matter yet.
2. Once `set_up` is true, it is alive if the last beat is at most `limits["beat"]` seconds old. A `beat` of `null` counts as not alive.
3. A link is good if `ok_at` is at most `limits["link"]` seconds old.
4. The machine is ready if it is alive, set up, not leaving, and **every link with `must`** is good.

Return a dict: `alive`, `ready`, and `waits_for`, the names of the `must` links that are not good, in alphabetical order. Fill `waits_for` always, also when the machine is not alive.
