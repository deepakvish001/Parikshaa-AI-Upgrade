A cricket league keeps one row for every player picked in a match, with the columns `team`, `player` and `runs`.

- `team` is missing for a guest player.
- `runs` is missing when the player did not get to bat. A score of `0` is a real innings.

**Write `team_report(df, m)`.** Return a DataFrame with columns `team`, `picked`, `batted`, `total`:

- `picked`: the number of rows of the team,
- `batted`: the number of its rows that have `runs`,
- `total`: the sum of those runs (`0` if there are none).

All rows without a team form one group, named `NOTEAM`. Keep only the groups with `batted` at least `m`. Order by `total`, largest first; equal totals by team name, increasing.
