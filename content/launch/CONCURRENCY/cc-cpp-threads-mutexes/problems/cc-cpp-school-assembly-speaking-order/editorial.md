## Problem

**How do threads that arrive in any order act in one fixed order?**

```text
Input   Output
1       10 20 30
3
2 30
0 10
1 20
```

The threads arrive as pos 2, 0, 1. Pos 2 sleeps, pos 0 speaks at once, then pos 1 and then pos 2, so the rolls are 10 20 30.

## Understand The Problem

- `pos` is the place in the speaking order, not the order of arrival.
- A sleeping thread may wake without a reason.
- Several threads sleep on the same condition variable.

> **Note:** waking up is only a hint that something may have changed; the condition must be checked again.

## Coming Up With The Solution

### Example 1: a student woken too early

Turn is 0. The student with pos 2 arrives, sees that turn is not 2 and sleeps. Something wakes him while turn is still 0. With a predicate he looks, finds it false and sleeps again. With a single `if` he would walk to the mike at once.

**Why this example?** it shows why the check has to be a loop.

### Brute force

A loop that takes the lock, looks at `turn` and lets go again is correct, but a waiting thread burns processor time while doing nothing useful.

### Optimal

Keep `turn` under a mutex. Call `wait(lock, [&]{ return turn == pos; })`: it checks, sleeps with the lock released, and checks again after every wake-up. When it returns the lock is held and it is your turn. Speak, add one to `turn`, and call `notify_all`, because you cannot choose which sleeper is next.

## Writing The Solution

Make one `Assembly`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) wake-ups and the extra space is O(1).

Common mistake: `notify_one` here: it may wake a student whose turn has not come, who goes back to sleep while the right one never wakes.

**Wait on a condition, never on a wake-up alone.**
