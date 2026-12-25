A town has a **one-way** ring road with `S` stops, numbered `1` to `S`. Autos drive only from stop `x` to `x+1`, and from `S` back to `1`. One link takes 1 minute. You have `K` autos, numbered `1` to `K`, each waiting at its start stop.

**Write a booking application** as the class `AutoStand(S, W, stops)` with three methods. Command times never go down.

`BOOK t from to` (method `book`): at minute `t` a rider at `from` wants to go to `to`. An auto can take the ride if it is **free** and can reach `from` in at most `W` minutes. Among these choose the one with
1. the shortest drive to `from`,
2. then the smallest earnings so far,
3. then the smallest number.

The chosen auto is busy from `t` until it drops the rider at `to`, at minute `t + drive + ride`. From that minute on it is free again and waits at `to`. The fare is `30` for a ride of up to 3 links, plus `7` for every further link. The drive to the rider is free. The fare is added to the auto's earnings at once. Accepted rides are numbered `1, 2, 3, ...`.

Answer: `BOOKED ride auto fare pickup`, where `pickup` is the minute the auto reaches the rider. Errors, checked in this order: `BAD STOP` (`from` or `to` is not in `1..S`), `SAME STOP` (`from` equals `to`), `NO AUTO` (no auto can take it).

`WHERE t a` (method `where`): `FREE stop` if auto `a` is free at minute `t`, else `BUSY stop minute` with the drop stop and drop minute of its ride.

`EARN a` (method `earn`): `rides money`, the rides auto `a` has accepted and their total fare.

For `WHERE` and `EARN`, if `a` is not in `1..K`, answer `NO SUCH AUTO`.
