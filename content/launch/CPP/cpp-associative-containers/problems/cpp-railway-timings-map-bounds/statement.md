A small railway station keeps a time board. Each departure has a time `t` (a number, larger means later) and a train number. At one time there is **at most one train**.

**Write the class `Timetable`** with these functions:

- `void put(int t, int train)`: set the train at time `t`. A train already at `t` is replaced.
- `int fromTime(int t) const`: the train of the earliest time `≥ t`.
- `int afterTime(int t) const`: the train of the earliest time `> t`.
- `int uptoTime(int t) const`: the train of the latest time `≤ t`.
- `int cancel(int a, int b)`: remove every departure with `a ≤ time ≤ b` and return how many were removed. It is promised that `a ≤ b`.

The three questions return `-1` when there is no such train. The program around the class is written for you.
