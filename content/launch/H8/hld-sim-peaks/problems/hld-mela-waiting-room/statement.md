**Booking of mela stalls opens at 10:00, and ten times the usual crowd comes at once. Choose how many people a minute may leave the waiting room, and how many servers to rent.** Write `plan(need)`. It returns `{"admit": a, "servers": s}`, or `None` when no design holds every need.

The rush is over before a new server could start, so the number of servers never changes.

`need` is a dict. `arrivals` lists how many people come in minute 0, 1, 2 and so on, after 10:00. In each minute these steps happen, in this order:

1. The people of this minute join the end of the line.
2. The first `admit` people of the line go in, or all of them if there are fewer. A person who came in minute `x` and goes in in minute `y` has waited `y - x` minutes.
3. **Inside** are all who went in during this minute or the `stay - 1` minutes before it. **Waiting** are those still in the line.
4. The load of this minute is `inside * inside_calls + waiting * wait_calls` requests: the page of the waiting room asks for news too. Here `inside` is the people inside and `waiting` those in the line.

After the last number of `arrivals` nobody comes. The run ends with the first minute in which both are true: `arrivals` has no later number, and the line is empty after step 2. That minute counts too. A very small `admit` can make the run over 30000 minutes long.

A design holds when all four are true:

- `wait`: nobody waits more than `wait_limit` minutes;
- `inside`: in no minute are more than `inside_max` people inside, because each of them holds a stall for payment;
- `servers`: in every minute the load is at most 80% of `servers * server_rpm`, where `server_rpm` is the requests one server can take in a minute;
- `cost`: `servers * price` is at most `budget`.

Ranges: `admit` 1 to 2000, `servers` 1 to 500, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.wait_limit`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ admit, servers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
