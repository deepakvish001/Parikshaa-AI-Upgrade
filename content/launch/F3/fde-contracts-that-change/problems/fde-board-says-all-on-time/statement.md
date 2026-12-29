**Find what is wrong in `board(wagons)` and mend it.** It turns the railway's wagon feed into the numbers on a steel mill's yard board.

One night the trackers in one district had no power. Nobody knew where half of the wagons were, yet the board said that nearly all were on time. The box *not told* has always shown 0, and the tonnes were too low that night.

Each wagon is a dict with `no` and, when the railway knows them:

- `late_min`: minutes late, `0` for on time;
- `tonnes`: its load, `0` for an empty wagon.

When the railway does not know a value, some zones leave the name out and others send `null`.

**Return a dict:**

- `on_time`: how many wagons are **known** to be at most 15 minutes late;
- `late`: how many are known to be more than 15 minutes late;
- `not_told`: how many wagons have no known delay;
- `average`: the average of the known delays in whole minutes, a half rounded up; `None` if no delay is known;
- `tonnes`: the total load, but only if the load of **every** wagon is known; otherwise `None`.
