A **one-way** ring road has `S` stops, `1` to `S`. Autos drive only from stop `x` to `x+1`, and from `S` back to `1`; one link takes 1 minute. There are `K` autos, `1` to `K`, each at its start stop. **Write a booking application** as the class `AutoStand(S, W, stops)` with three methods. Command times never go down.

`BOOK t from to` (method `book`): at minute `t` a rider at `from` wants to go to `to`. A **busy auto can be booked too**: it starts for the new rider only after dropping all riders booked before.

An auto is **free** at its last drop (stop and minute), or at its start stop and minute `0` if it has no ride. Its pickup minute is the later of `t` and that free minute, plus the drive to `from`. It can take the ride if the pickup minute is at most `t + W`. Choose:
1. the earliest pickup minute,
2. then the earlier free minute,
3. then the smallest number.

That auto drops the rider at minute `pickup + ride` (`ride` = links from `from` to `to`); that is its new free minute and `to` its free stop. The fare is `10` a link. But if the ride uses the link from `S` back to `1` (`from > to`), it costs `15` for every link. The drive to the rider is free. The fare is added to the auto's earnings at once. Accepted rides are numbered `1, 2, 3, ...`. Earnings can be **larger than 32 bits**.

Answer `BOOKED ride auto fare pickup`. Errors, checked in this order: `BAD STOP` (`from` or `to` not in `1..S`), `SAME STOP`, `NO AUTO` (no auto can take it).

`WHERE t a` (method `where`): `FREE stop` if the free minute of auto `a` is at most `t`, else `BUSY stop minute` (last drop stop and minute).

`EARN a` (method `earn`): `rides money`, rides accepted by auto `a` and their total fare.

For `WHERE` and `EARN`, if `a` is not in `1..K`, answer `NO SUCH AUTO`.
