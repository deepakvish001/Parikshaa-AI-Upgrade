## Problem

**Find the chance that the last pair scores the target.**

```text
Input         Output
2 2           0.250000000
50 50 0 0 0
0 0 50 0 50
```

Only one path wins: A takes a single and then B scores 2. The two chances are 0.5 each, so the answer is 0.25.

## Understand The Problem

- Each batter has a separate set of five chances.
- The ball number matters, because strike changes after balls 6, 12, 18 and so on.
- Any out ends the match at once.

> **Note:** A single on the 6th ball changes the strike twice, so the same batter faces again.

## Coming Up With The Solution

### Example 1: B blocks and A hits

Say 2 balls and 4 runs, A hits a 4 half the time and takes no run otherwise. Ball 2 alone wins with chance 0.5. Ball 1 wins at once with 0.5, or goes on with 0.5 to a chance of 0.5. Total 0.75.

**Why this example?** It shows the chance of a state as a weighted mix of the chances of the next states.

### Brute force

Follow every result of every ball. The paths grow like 4 to the power of the balls, far too many for 300 balls.

### Optimal

Many paths meet in the same state: ball number, runs needed and striker. Solve the states from the last ball to the first. A state with 0 runs needed is worth 1. After the last ball any other state is worth 0. Each state adds four chances times the value of the next state; the out result adds nothing. Only the values of the next ball are needed, so two rows are enough.

## Writing The Solution

Read the input, call `winChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chase-chance-with-two-batters-run]]

The time complexity is O(balls · runs) and the extra space is O(runs).

Common mistake: forgetting that a single on the last ball of an over keeps the same batter on strike.

**A chance over many random steps is a table of states filled from the end.**
