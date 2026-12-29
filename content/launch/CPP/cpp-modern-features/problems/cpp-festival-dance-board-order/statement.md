Write `bool operator<(const Team& a, const Team& b)` that returns `true` when team `a` stands above team `b` on a dance score board.

`a` stands above `b` when:
1. `a` has **more** points;
2. if points are equal, `a` has **fewer** faults;
3. if both are equal, the name of `a` comes **first** in dictionary order.

The struct `Team { string name; int points; int faults; };` and `main` are written. `main` keeps the `n` teams in a `set<Team>`, so the first element is the leader. After every change of one team it prints the leader and the team at the bottom.
