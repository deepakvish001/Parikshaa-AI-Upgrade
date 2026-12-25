## Problem

**Find the final score after all events.**

```text
Input   Output
WWLW    3 1
```

Home scores twice, Away once, then Home once more. Away never reaches 0, so there is no bonus.

## Understand The Problem

- Every event moves exactly one point, and sometimes two bonus points.
- A revival happens only if the scoring team has a player out.
- After an all out the empty team is full again.

> **Note:** The other team's count does not change when a team comes back after all out.

## Coming Up With The Solution

### Example 1: a revival between two outs

Take `LLW`. Home drops to 6 and then 5. With W, Away drops to 6 (it was 7) and Home goes back to 6. The score is 1 to 2.

**Why this example?** It shows that the revival helps the team that scores, not the team that loses a player.

### Brute force

Keep a list of all 14 players and switch them on and off. It is fine here, only longer to write.

### Optimal

Four numbers are enough: players on court and points of each team. For each event lower one count, add a point, raise the other count up to 7, and handle all out.

## Writing The Solution

Read the input, call `finalScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:all-out-scoreboard-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting to cap the revival at 7, so a team looks stronger than it is.

**In a simulation, write every rule as one line in the order the story gives it.**
