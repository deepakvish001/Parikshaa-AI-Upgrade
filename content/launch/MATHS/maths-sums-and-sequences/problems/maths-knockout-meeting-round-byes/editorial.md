## Problem

**Find the round in which two teams meet in a knockout with byes, and how many byes they get before it.**

```text
Input   Output
3       2 1
7 5 7   3 1
6 1 5   3 0
8 2 7
```

With 7 teams, teams 5 and 7 are not paired in round 1: 5 plays 6 and 7 gets a bye. In round 2 they stand 3rd and 4th, so they play. The byes are 1.

## Understand The Problem

- Pairs are made from the front of the line.
- With an odd number of teams, the last one rests.
- Byes are counted only before the meeting round.

> **Note:** Only the positions of the two teams matter, not the other teams.

## Coming Up With The Solution

### Example 1: nine teams, the last one waits

Take 9 teams, a = 9 and b = 1. Round 1: team 9 gets a bye and the line has 5. Round 2: it is last of 5, bye again, line 3. Round 3: last of 3, bye again, line 2. In round 4 teams 1 and 9 play. The answer is round 4 with 3 byes.

**Why this example?** It shows that byes can stack when a team stays last in an odd line.

### Brute force

Keep the whole list of teams and play round by round. With 10^9 teams this needs a billion entries.

### Optimal

Count positions from 0. Pairs are (0,1), (2,3) and so on, so the winner of position p moves to p // 2. The new size is (size + 1) // 2, which keeps the resting team. The two teams play when p // 2 is equal for both. A bye happens to position size - 1 when size is odd. Each round halves the size, so about 30 steps are enough.

## Writing The Solution

Read the input, call `meetRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-knockout-meeting-round-b-run]]

The time complexity is O(t log n) and the extra space is O(1).

Common mistake: rounding the size down, or counting byes after the two teams have met.

**Halving positions gives the path of a team in a knockout, and the number of steps is a logarithm.**
