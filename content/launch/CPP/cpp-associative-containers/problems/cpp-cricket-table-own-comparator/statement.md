A colony cricket league shows its points table all day. A team is `struct Team { string name; int points; int rate; };`. Team `a` stands **above** team `b` if it has more points; with equal points, the higher `rate`; with both equal, the name that comes first in alphabetical order.

**Write two things.**

1. `struct TableOrder`, a comparator, so that `set<Team, TableOrder>` holds teams from the top of the table to the bottom.
2. `class Table` with:
   - `void play(const string& name, int p, int r)`: add `p` to the points and `r` to the rate of the team. A new team starts at `0` and `0`.
   - `vector<string> top(int k) const`: the names of the first `k` teams (all teams if there are fewer).
   - `string bottom() const`: the name of the last team.

The program around them is written for you. It also puts the teams of a registration list into its own `set<Team, TableOrder>` and prints them.
