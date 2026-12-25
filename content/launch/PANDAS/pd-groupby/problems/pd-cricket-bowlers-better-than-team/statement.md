A cricket league keeps one row for every **spell**: `match`, `team`, `bowler`, `balls`, `runs` (runs given in that spell). A bowler can have several spells in one match. Two teams can have bowlers with the same name; they are different bowlers.

The **economy** of a set of spells is `6 * total runs / total balls`. Lower is better.

**Write `tight_bowlers(df, B, k)`.** A bowler qualifies if both hold:

- they bowled at least `B` balls in all,
- their economy is **strictly lower** than the economy of their team. The team's economy uses **all** spells of the team, those of this bowler and of bowlers with few balls too.

For each team keep the `k` qualified bowlers with the lowest economy; equal economy by name, increasing. Return a DataFrame with columns `team`, `bowler`, `matches` (different matches the bowler played), `balls`, `runs`, `economy`, ordered by team name, then economy, then name.
