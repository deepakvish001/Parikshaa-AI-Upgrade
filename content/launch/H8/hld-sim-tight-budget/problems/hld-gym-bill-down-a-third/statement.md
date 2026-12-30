**A gym chain's app costs too much: change its design so that the bill falls by a third and every promise still holds.** Write `trim(need)`. It returns the new design, or `None` when no design holds every need.

`need["now"]` is today's design. It keeps the three promises below, with waste. A design has four whole numbers:

| Number | Range | Meaning |
|---|---|---|
| `busy_servers` | 1 to 500 | servers in the `busy_hours` hours of each day |
| `quiet_servers` | 1 to 500 | servers in the other hours |
| `hot_days` | 0 to 365 | progress photos this young stay on fast disk |
| `backup_every` | 1 to 24 | hours from one full backup to the next |

**The promises**

- `door`: in the busy hours one of the `busy_servers` may be lost, and the others still carry `busy_rate` requests a second, each at 70% of `server_rps` or less. In the quiet hours the same holds for `quiet_servers` and `quiet_rate`.
- `photos`: `ages` is a list of `[days, percent]`. The last row whose `days` is not above `hot_days` says which percent of photo opens is fast. The rest is slow: at most `slow_percent`.
- `backups`: `backup_every` is at most `lose_hours`.

**The other needs**

- `changes`: at most `max_changes` of the four numbers differ from `now`.
- `cost`: the new bill is at most two thirds of the bill of `now`. These two thirds are rounded down to a whole rupee.

**The bill** for a month of 30 days, in rupees, is the sum of:

- servers: `server_hour` for each server and hour;
- photos: `gb_a_day` GB for each of `kept_days` days. A day costs `hot_gb` a GB when it is among the `hot_days` youngest, else `cold_gb`. A `hot_days` above `kept_days` counts as `kept_days`;
- slow opens: `opens` is in thousands a month; each thousand slow ones cost `fetch`;
- backups: `24 * backup_days / backup_every`, rounded up, are kept; each costs `backup_price`.

**Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, `need.server_rps`, with `now` as a `Design` and `ages` as rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` and `need.now` are objects. Return `{ busy_servers, quiet_servers, hot_days, backup_every }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and the four numbers of a `Design` are written `busyServers`, `quietServers`, `hotDays`, `backupEvery`.
