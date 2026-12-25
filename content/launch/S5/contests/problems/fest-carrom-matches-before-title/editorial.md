## Problem

**For each event, find how many matches the champion who started at seat `p` played.**

```text
Input   Output
2       2
7 7     3
6 3
```

With 7 players the last seat rests in the first round, which leaves 4 players. She then plays the semi-final and the final, so 2 matches.

## Understand The Problem

- Neighbour seats `1-2`, `3-4` and so on play each other.
- Only the last seat of an odd row rests.
- `n` can be 10^18, so the rounds must be followed with numbers, not with a list.

> **Note:** The bye does not depend on who the player is, only on her seat and the number of players in that round.

## Coming Up With The Solution

### Example 1: five players, champion at the end

Take 5 players and seat 5. She is last of an odd row, so she rests, and now 3 players remain with her at seat 3. Again she is last of an odd row and rests. Then 2 players remain, and she plays the final. She played only 1 match, although there were 3 rounds.

**Why this example?** It shows that the number of rounds and the number of matches can differ a lot.

### Brute force

Keep the list of players and build the next round from it. For `n` near 10^18 the list cannot even be stored.

### Optimal

Only the champion matters. In a round she plays unless `p == n` and `n` is odd. After the round, seats `1` and `2` become seat `1`, seats `3` and `4` become seat `2`, so `p` becomes `(p + 1) // 2`, and `n` becomes `(n + 1) // 2`. About 60 rounds are enough even for the largest `n`.

## Writing The Solution

Read the input, call `matchesPlayed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-carrom-matches-before-tit-run]]

The time complexity is O(t log n) and the extra space is O(1).

Common mistake: answering the number of rounds, about `log2 n`, and forgetting the byes.

**When one player matters, follow her seat, not the whole tournament.**
