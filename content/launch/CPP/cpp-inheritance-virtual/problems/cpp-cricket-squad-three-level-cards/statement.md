A cricket coach keeps one card for every player. The squad holds them all as `Player` pointers.

**Write `Player`, `Bowler` (child of `Player`) and `AllRounder` (child of `Bowler`).** Each takes the player's `id`.

- `play(runs, wickets)` prints `points <p>` and adds `p` to the card's total. A `Player` gets `runs`. A `Bowler` gets the `Player` points plus `25` for each wicket. An `AllRounder` gets the `Bowler` points, plus `15` if `runs >= 30` and `wickets >= 2`.
- After that, if `p >= 50`, a card prints `<id> fifty`. An `AllRounder` prints it too, and then `<id> both ways`.
- `role()` gives `bat`, `bowl`, or for an all-rounder `all+` followed by the `Bowler` role. `score()` gives the total.
- The constructor of `Player` adds `1` to the global `cards`, and its destructor takes it back and prints `Player leaves <id> <total>`. The destructors of the other two print `Bowler leaves <id>` and `AllRounder leaves <id>`.

`Player` must have a virtual destructor. The rest is written for you.
