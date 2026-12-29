**Write five kinds of ball and the class `Innings`**, which keeps one cricket innings and can take balls back.

The class `Ball` is given. It answers five questions: `teamRuns()`, `batterRuns()` (for the batter who faced it), `ran()` (how often the batters ran across), `counts()` (is it one of the 6 balls of the over) and `isOut()`. Your kinds:

- `Hit(runs)`: `runs` for team and batter. For 4 and 6 nobody runs; for any other number they ran all of them.
- `Wide(ran)`: `1 + ran` for the team, none for the batter; does not count.
- `NoBall(runs)`: like `Hit(runs)`, but the team gets 1 more and it does not count.
- `Byes(ran)`: `ran` for the team, none for the batter.
- `Out()`: no runs, a batter is out.

`Innings(players, overs, target)`: `players` is the batting order; the first faces, the second stands at the other end. The program may change its list later; your innings must not notice. `target` 0 means none.

- `bowl(ball)` returns false and changes nothing when the innings has ended. Otherwise it returns true and does, in order:
  1. Add the runs.
  2. If `ran()` is odd, the batters change ends.
  3. If `isOut()`, the batter who **faced** this ball leaves, and the next player takes the end where that batter now stands.
  4. If the ball was the 6th counted one of an over, they change ends.
- `undo()` takes back the last ball bowled, as if it had never been; false when there is none, else true. It also works after the end.
- `result()`: the first that fits of `target` (runs at least `target`), `all-out` (one player left), `overs-done`, `playing`.
- `score()`: a text like `47/3 6.2`: runs, wickets, full overs, balls of this over.
- `batting()`: the name of the one who faces next, then the other. After `all-out` only the one left.
- `runsOf(player)`: -1 for a name not in the order.
- `extras()`: team runs that no batter got.

The program has balls of its own. Python names: `team_runs`, `batter_runs`, `is_out` and `runs_of`.
