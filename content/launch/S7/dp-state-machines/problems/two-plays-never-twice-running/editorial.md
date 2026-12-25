## Problem

**Find the most tickets the theatre can sell without staging the same play twice in a row.**

```text
Input       Output
5           27
5 8 6 7 3
2 1 4 2 6
```

The best plan alternates drama, comedy, drama, comedy, drama: 2 + 8 + 4 + 7 + 6 = 27. No play repeats on neighbouring evenings.

## Understand The Problem

- `comedy[i]` and `drama[i]` are the tickets for evening `i`.
- A closed evening sells nothing and lets either play run next.
- The answer is one total, not the plan itself.

> **Note:** Tonight's rule looks only at last evening. So we do not need the whole history, only which of three things happened.

## Coming Up With The Solution

### Example 1: a tempting first evening

Take comedy 10 then 100, and drama 9 then 1. Staging the comedy first gives 10 plus 1, which is 11. Staging the drama first gives 9 plus 100, which is 109.

**Why this example?** Picking the larger number tonight looks sensible but blocks a much bigger evening. It shows why every state must be kept.

### Brute force

Try closed, comedy and drama for every evening. That is 3 to the power n plans, hopeless for 100000 evenings.

### Optimal

Keep `off`, `com` and `dra`: the best total so far when the last evening was closed, comedy or drama. Tonight `com` is `comedy[i]` plus the larger of yesterday's `off` and `dra`. `dra` works the same way, and `off` is the best of all three. Start all at 0 and print the largest at the end.

## Writing The Solution

Read the input, call `bestSeason`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-plays-never-twice-running-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: updating `com` first and then using the new value to compute `dra`. Compute all three from yesterday's values.

**When a rule looks only one step back, one variable per last choice is enough.**
