## Problem

**Find which wing is left when every member strikes one rival per turn and plays as well as possible.**

```text
Input     Output
TNNTNNT   Neem
```

The line is `TNNTNNT`. Teak speaks first and removes one Neem member. The next Neem member removes a Teak member, and so on. Neem has one member more, and it uses that edge to clear the other wing.

## Understand The Problem

- The order of the string is the order of speaking, and it repeats.
- You choose whom to strike; the choice is not forced.
- A struck member never speaks, so striking early saves your wing a loss.

> **Note:** The wing with more members does not always win. Speaking early matters too.

## Coming Up With The Solution

### Example 1: six members

Take `NTTNTN`, with positions 0 to 5. Neem at 0 strikes the Teak member at 1. Teak at 2 strikes the Neem member at 3. Teak at 4 strikes the Neem member at 5. In round two, Neem at 0 speaks first and strikes the Teak member at 2. Then Teak at 4 strikes Neem at 0. Teak is left.

**Why this example?** Both wings start with three members, so only the order of speaking can decide.

### Brute force

Try every possible target on every turn and ask whether the speaker's wing can still win. The number of games grows faster than doubling with each member, so it works only for about a dozen.

### Optimal

A speaker should remove the rival who would speak soonest. That rival is the first one able to hurt the wing, and removing any later one leaves it free to act. So put the positions of each wing in a queue. Compare the two fronts. The smaller position speaks first: it stays, and goes to the back as position plus `n` for the next round. The other one is removed. Stop when one queue is empty. Each step removes a member, so there are fewer than `n` steps.

## Writing The Solution

Read the input, call `lastWing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-wings-strike-vote-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting the members and naming the bigger wing, or striking the rival nearest the front of the line even though another one speaks sooner.

**When rivals remove each other in turns, remove the one who would act next.**
