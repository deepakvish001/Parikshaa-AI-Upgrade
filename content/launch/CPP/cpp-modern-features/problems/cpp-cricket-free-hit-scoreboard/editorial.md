## Problem

**How do we follow a match ball by ball when different balls change different parts of the state?**

```text
Input      Output
2 9        over 1: 9/1, 1 on strike
run 1      10/1 in 1.1, 3 on strike
noball 0
wide 0
out
run 2
out
run 0
run 4
run 1
```

The run swaps the ends, the no ball arms the free hit, the wide keeps it, and the first `out` only uses it. The second `out` counts.

## Understand The Problem

- Only `run` and `out` are legal balls.
- The free hit lasts until the next legal ball.
- Ends swap for odd runs taken, not for the penalty run.

> **Note:** the last wicket closes the innings at once, with no over summary.

## Coming Up With The Solution

### Example 1: a wide with one run

Batters 1 and 2 are in, 1 on strike. `wide 1` adds 2 runs and, since the run taken is 1, puts batter 2 on strike. `noball 2` adds 3 and keeps the ends. `out` is a free hit, so nothing happens except that one legal ball is counted. The score line reads `5/0 in 0.1, 2 on strike`.

**Why this example?** it separates the runs taken from the runs added.

### Brute force

Read the ball's name and update everything in a long chain of `if` and `else`. It is as fast, but the free hit, the ball count and the swap get repeated in several branches, and one branch is easily forgotten.

### Optimal

Store the score, wickets, legal balls, the two batter numbers and a `bool` for the free hit. Visit the ball: each overload changes its own part and returns an `enum class` value saying whether the ball was legal. Then, once, count the legal ball; after the sixth swap the ends and return the summary as an `optional` tuple, which the caller unpacks with a structured binding.

## Writing The Solution

Make one `Scoreboard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: clearing the free hit on a wide, so the next `out` wrongly costs a wicket.

**Put what differs in the overloads and what is common after the visit.**
