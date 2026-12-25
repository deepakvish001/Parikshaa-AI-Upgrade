A cricket league keeps one row for every innings: `season`, `team`, `player`, `runs`. A player has many rows in a season. A player can play for another team in another season, or move in the middle of a season.

A **squad** is one team in one season. Its total is the sum of all its runs.

**Write `star_batters(df, T, k)`.**

1. Keep only the squads whose total is at least `T`.
2. In each kept squad, rank the players by the runs they made **for that squad**, largest first; equal runs by name, increasing. Take the first `k` (all of them if there are fewer).
3. Each gets a `share`: their runs as a percentage of the **whole** squad total.

Return a DataFrame with columns `season`, `team`, `player`, `runs`, `share`, ordered by season, then team, then rank.
