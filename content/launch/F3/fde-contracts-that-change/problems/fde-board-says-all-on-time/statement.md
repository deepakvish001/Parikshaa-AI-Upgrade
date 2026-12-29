A steel mill has a big board in its yard, fed by the railway's wagon feed. On Tuesday night the trackers in one district had no power. That night the board said that 38 of 40 wagons were on time with an average delay of 3 minutes. In truth nobody knew where half of them were, and the furnace ran short of ore at four in the morning.

"The box *not told* has shown 0 since the day you put the board up," says the yard master, Mrs. Kujur. "And the tonnes were also too low that night."

**Find what is wrong in `board(wagons)` and mend it.** Each wagon is a dict with `no` and, when the railway knows them, `late_min` (minutes late, `0` for on time) and `tonnes` (its load, `0` for an empty wagon). When the railway does not know a value, some zones leave the name out and others send `null`.

The board must show this:

- `on_time`: how many wagons are **known** to be at most 15 minutes late;
- `late`: how many are known to be more than 15 minutes late;
- `not_told`: how many wagons have no known delay;
- `average`: the average of the known delays in whole minutes, a half rounded up; `None` if no delay is known;
- `tonnes`: the total load, but only if the load of **every** wagon is known; otherwise `None`, and the board shows a dash.
