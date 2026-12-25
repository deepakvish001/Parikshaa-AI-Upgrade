At a festival `n` dance teams are on a score board. A team is a `Team` with a `name`, its `points` and its `faults`. Team `a` stands above team `b` when:

1. `a` has **more** points;
2. if points are equal, `a` has **fewer** faults;
3. if both are equal, the name of `a` comes **first** in dictionary order.

**Write `bool operator<(const Team& a, const Team& b)`** that returns `true` when `a` stands above `b`.

The struct `Team { string name; int points; int faults; };` and `main` are written for you. `main` keeps the teams in a `set<Team>`, so the first element is the leader. After every change of one team it prints the leader and the team at the bottom.
