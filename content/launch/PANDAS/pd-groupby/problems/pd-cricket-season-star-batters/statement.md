**Write `star_batters(df, T, k)`** for a table with one row per innings: `season`, `team`, `player`, `runs`.

A **squad** is one team in one season, and its total is the sum of all its runs.

1. Keep only the squads whose total is at least `T`.
2. In each kept squad, rank the players by the runs they made **for that squad**, largest first; equal runs by name, increasing. Take the first `k` (all if fewer).
3. Each gets a `share`: their runs as a percentage of the **whole** squad total.

A player has many rows in a season, and can play for another team in another season or move mid-season.

Return a DataFrame with columns `season`, `team`, `player`, `runs`, `share`, ordered by season, then team, then rank.
