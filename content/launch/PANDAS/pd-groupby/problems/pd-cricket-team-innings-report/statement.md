**Write `team_report(df, m)`.** `df` has one row per player picked in a match: `team`, `player`, `runs`. Return a DataFrame with columns `team`, `picked`, `batted`, `total`:

- `picked`: the number of rows of the team,
- `batted`: the number of its rows that have `runs`,
- `total`: the sum of those runs (`0` if there are none).

`team` is missing for a guest player; all rows without a team form one group, named `NOTEAM`. `runs` is missing when the player did not get to bat; a score of `0` is a real innings.

Keep only the groups with `batted` at least `m`. Order by `total`, largest first; equal totals by team name, increasing.
