A railway station keeps a waiting board in a `set<Passenger, Ahead>`. A `Passenger` has the `int` members `pnr`, `age` and `stamp` (booking time). Passengers of age `60` or more are **seniors**. The board order is:

1. every senior is ahead of every non-senior;
2. between two seniors, the older one is ahead;
3. otherwise (two seniors of one age, or two non-seniors, **whatever their ages**) the smaller `stamp` is ahead;
4. same `stamp` too: the smaller `pnr` is ahead.

**Write the comparator `Ahead`.** It returns `true` when `a` stands ahead of `b`. Passengers with different `pnr` must all stay on the board.

The program around it is written for you.
