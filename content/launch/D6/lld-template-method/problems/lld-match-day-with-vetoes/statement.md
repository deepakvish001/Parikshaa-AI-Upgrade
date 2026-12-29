**Write the base class `MatchDay` and its kinds `LeagueDay` and `KnockoutDay`**: a match goes through fixed steps, and at three of them a kind may say no.

The class `Table` is given: `add(team, points)` gives points to a team.

`MatchDay(table)` has the method `play(home, away, goals)`. `goals` holds two numbers for each part of the match: home's goals, then away's. It works like this:

1. Ask `mayStart(home, away)`. On false the result is `called-off`.
2. Before **every** part, also the first, ask `mayGoOn(part, homeGoals, awayGoals)`: the number of the part, from 1, and the goals **so far**. On false the result is `abandoned`. Otherwise add the goals of this part.
3. After the last part ask `accepts(homeGoals, awayGoals)` with the full score. On false the result is `replay`.
4. Only now give points: `winPoints()` to the winner and nothing to the loser, or 1 to each team on equal goals. The result is `<homeGoals>-<awayGoals>`.

After a no, nothing more is asked and no points are given. Whatever the result is, `play` calls `announce(result)` exactly once, last, and returns the result.

`winPoints()` is left open. The other hooks have defaults: the three questions answer true, and `announce` does nothing.

- `LeagueDay(table)`: a win is worth 3.
- `KnockoutDay(table)`: a win is worth 1, and equal goals are not accepted.

The program extends both kinds with hooks of its own.

In Python the methods are `may_start`, `may_go_on` and `win_points`.
