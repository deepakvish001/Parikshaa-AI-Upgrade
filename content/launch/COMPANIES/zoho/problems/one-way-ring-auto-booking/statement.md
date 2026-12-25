A town has a **one-way** ring road with `S` stops, numbered `1` to `S`. Autos drive only from stop `x` to `x+1`, and from `S` back to `1`. One link takes 1 minute. You have `K` autos, numbered `1` to `K`, each waiting at its start stop.

**Write a booking application** as the class `AutoStand(S, W, stops)` with three methods. Command times never go down.

`BOOK t from to` (method `book`): at minute `t` a rider at `from` wants to go to `to`. A **busy auto can be booked too**: it starts for the new rider only after it has dropped all the riders booked before.

For every auto take the stop and minute where it is **free**: its last drop, or its start stop and minute `0` if it has no ride yet. Its pickup minute is the later of `t` and that free minute, plus the drive from that stop to `from`. An auto can take the ride if the pickup minute is at most `t + W`. Among these choose the one with
1. the earliest pickup minute,
2. then the earlier free minute (it has been idle longer, or finishes sooner),
3. then the smallest number.

The chosen auto drops the rider at minute `pickup + ride`, where `ride` is the number of links from `from` to `to`. That is its new free minute, and `to` its new free stop. The fare is `10` a link. But if the ride uses the link from `S` back to `1` (that is, `from > to`), it costs `15` for every link. The drive to the rider is free. The fare is added to the auto's earnings at once. Accepted rides are numbered `1, 2, 3, ...`. Earnings can be **larger than 32 bits**.

Answer: `BOOKED ride auto fare pickup`. Errors, checked in this order: `BAD STOP` (`from` or `to` is not in `1..S`), `SAME STOP` (`from` equals `to`), `NO AUTO` (no auto can take it).

`WHERE t a` (method `where`): `FREE stop` if the free minute of auto `a` is at most `t`, else `BUSY stop minute` with its last drop stop and drop minute.

`EARN a` (method `earn`): `rides money`, the rides auto `a` has accepted and their total fare.

For `WHERE` and `EARN`, if `a` is not in `1..K`, answer `NO SUCH AUTO`.
