Write `Scoreboard`, which plays a cricket innings ball by ball and returns a summary when an over ends.

Batters are numbered `1, 2, 3, ...` as they come in; `1` faces first, `2` is at the other end. `Ball` is `variant<Run, Wide, NoBall, Out>`; `Run`, `Wide`, `NoBall` hold `int runs`. `using Over = tuple<int, int, int, int>;` is (over number, score, wickets, striker).

- `Scoreboard(int limit)`: innings closes when `limit` wickets fall.
- `optional<Over> bowl(const Ball& ball)`: summary only if this ball completes an over and the innings is still open.
- `bool closed() const`
- `tuple<int, int, int, int> result() const`: (score, wickets, legal balls, striker).

Rules:
- `Run r`: scores `r`, legal. Batters swap ends if `r` is odd.
- `Wide r`: scores `1 + r`, swaps if `r` is odd, **not** legal.
- `NoBall r`: scores `1 + r`, swaps if `r` is odd, not legal; the next legal ball is a free hit. A wide does not use it up.
- `Out`: legal. On a free hit nothing happens; otherwise a wicket falls and the new batter takes the striker's place.
- After every 6 legal balls ends swap; the summary shows the striker after that.
- A closed innings ignores further balls.
