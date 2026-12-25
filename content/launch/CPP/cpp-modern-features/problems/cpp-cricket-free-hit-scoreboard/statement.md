A colony cricket match has its own rules. Batters are numbered `1, 2, 3, ...` in the order they come in; `1` faces the first ball and `2` stands at the other end. Each ball is a `Ball`, a `variant<Run, Wide, NoBall, Out>`, where `Run`, `Wide` and `NoBall` hold `int runs`.

**Write the class `Scoreboard`.** `using Over = tuple<int, int, int, int>;` holds (over number, score, wickets, batter on strike).

- `Scoreboard(int limit)`: the innings closes when `limit` wickets have fallen.
- `optional<Over> bowl(const Ball& ball)`: play one ball. Return the summary only if this ball completes an over and the innings is still open.
- `bool closed() const`
- `tuple<int, int, int, int> result() const`: (score, wickets, legal balls, batter on strike).

The rules:

- `Run r` scores `r`; the batters swap ends if `r` is odd. It is a legal ball.
- `Wide r` scores `1 + r`, swaps if `r` is odd, and is **not** legal.
- `NoBall r` scores `1 + r`, swaps if `r` is odd, is not legal, and makes the next legal ball a free hit. A wide does not use up the free hit.
- `Out` is a legal ball. On a free hit nothing happens. Otherwise a wicket falls and the new batter takes the striker's place.
- After every 6 legal balls the batters swap ends. The summary shows the batter on strike after that swap.

A closed innings ignores all further balls.
