## Problem

**Which loop changes the plates, and which one only looks at them?**

```text
Input   Output
3 3     10
2 0 5   5
1 1     8
3 2     3 1 4
2 4
```

After serving 1 the plates hold 3, 1 and 6. The guess of eating 2 adds 1, 0 and 4 to give 5 and leaves the plates alone. The limit 4 then cuts only the 6, so the total is 8.

## Understand The Problem

- Kinds 1 and 2 are real and stay for later rounds.
- Kind 3 only answers a question.
- A plate can be emptied but never holds a negative number.

> **Note:** the guess must not be remembered by the next round.

## Coming Up With The Solution

### Example 1: guess before serving

Take plates 4 and 1 and ask a guess with 3. The loop copies 4 into `p`, lowers it to 1 and adds it. It copies 1 into `p`, lowers it to 0 and adds that. The answer is 1 and the plates are still 4 and 1. Serving 2 afterwards with `int& p` makes them 6 and 3.

**Why this example?** the same loop shape keeps the plates in one case and changes them in the other.

### Brute force

Loop over indexes and write `plates[k]` to change a plate, or a separate variable for the guess. It does the same n steps in each of the q rounds, at most two million in all, so it is fast too.

### Optimal

A range for visits every element in order. `for (int p : plates)` copies each one into `p`, so you may change `p` freely. `for (int& p : plates)` makes `p` another name for the element, so every change stays. Pick the form by what the round must do, and add the sum in the same loop.

## Writing The Solution

Read the input, call `playRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: forgetting the `&` in the serving loop. The function still returns a believable total for that round, and the next round starts from the old plates.

**No `&`, no change to the container.**
