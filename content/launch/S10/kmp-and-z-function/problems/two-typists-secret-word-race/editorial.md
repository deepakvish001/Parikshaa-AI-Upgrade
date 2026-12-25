## Problem

**Find who wins the typing race with best play, and after how many letters.**

```text
Input   Output
aba     Meena 3
bb
ab
b
```

Meena types `a`, Raju is forced to type `b`, and Meena completes `aba` with the third letter.

## Understand The Problem

- Only consecutive letters on the strip form a word.
- A player may be forced to finish the other player's word.
- `Draw` means that the strip can be typed for ever.

> **Note:** All that matters about the strip is how far each word is matched by its end.

## Coming Up With The Solution

### Example 1: a forced finish

Take a = `b`, b = `cc` and both keys only `c`. Meena types `c`. Raju then types `c`, and the strip `cc` gives Raju the win after 2 letters.

**Why this example?** It shows that a player with no other key must help the other, and that the last typist need not be the winner.

### Brute force

Treat every ending of the strip as a position and repeat rounds of marking. Long words make both the positions and the rounds far too many.

### Optimal

Each word gets a KMP automaton, so every letter moves the two matched lengths in one step. Only as many pairs can occur as there are prefixes of the two words. Add the turn and record the moves. Start from the two finished positions and go backwards. A position is won for its mover when one move reaches such a win. It is lost when its count of unsolved moves drops to zero. Processing in order of length makes winners fast and losers slow by itself.

## Writing The Solution

Read the input, call `raceWinner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-typists-secret-word-race-run]]

The time complexity is O(26 · (|a| + |b|)) and the extra space is O(26 · (|a| + |b|)).

Common mistake: taking the length of a lost position from its first losing move. The loser chooses the longest one.

**A turn game on an endless strip becomes a small graph once the strip is replaced by matching states.**
