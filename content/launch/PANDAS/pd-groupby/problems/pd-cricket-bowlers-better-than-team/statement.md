**Write `tight_bowlers(df, B, k)`** for a table with one row per **spell**: `match`, `team`, `bowler`, `balls`, `runs` (runs given).

The **economy** of a set of spells is `6 * total runs / total balls`; lower is better. A bowler qualifies if both hold:

- they bowled at least `B` balls in all,
- their economy is **strictly lower** than their team's economy. The team's economy uses **all** spells of the team, those of this bowler and of bowlers with few balls too.

A bowler may have several spells in one match. Bowlers with the same name in two teams are different bowlers.

For each team keep the `k` qualified bowlers with the lowest economy; equal economy by name, increasing. Return a DataFrame with columns `team`, `bowler`, `matches` (different matches the bowler played), `balls`, `runs`, `economy`, ordered by team name, then economy, then name.
