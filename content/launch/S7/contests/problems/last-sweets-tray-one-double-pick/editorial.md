## Problem

**Two players take sweets from the ends of a row, each with one double pick; find the first player's best lead.**

```text
Input   Output
3       10
1 9 2
```

With 1, 9, 2 Meera takes 9 and 2 together and Kabir is left with 1, so the lead is 10. Taking a single end sweet would hand the 9 to Kabir.

## Understand The Problem

- Taking two means two neighbouring sweets at one end, never one from each end.
- The two double picks are separate.
- Scores may be negative, and a turn cannot be skipped.

> **Note:** The total of all scores is fixed, so both players are really fighting over one number: the difference.

## Coming Up With The Solution

### Example 1: a bad sweet as a weapon

Take `-2, 5`. Meera could take both with the double for 3. Or she takes 5 alone and Kabir has to take -2, for a lead of 7. She keeps the double.

**Why this example?** It shows that taking more sweets is not always better, so both kinds of move must be tried.

### Brute force

Play every sequence of moves. The number of sequences grows exponentially, so 600 sweets are far out of reach.

### Optimal

The sweets left always form a stretch. A state is the stretch plus two yes or no flags: does the mover have the double, and does the other. Let its value be the mover's best lead from here. A move takes a score and leaves a shorter stretch to the opponent, so it is worth that score minus the opponent's value, where the flags change places. A double pick also switches off the mover's flag. Fill stretches from short to long, keeping only the last two lengths.

## Writing The Solution

Read the input, call `bestLead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-sweets-tray-one-double-pi-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: forgetting to swap the flags, so the opponent plays with your double pick.

**In a game on a row, store the lead of whoever moves, and put every one-time power in the state.**
