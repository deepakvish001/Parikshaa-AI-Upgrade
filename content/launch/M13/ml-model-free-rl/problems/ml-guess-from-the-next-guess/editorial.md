## Problem

**What are the guesses of minutes left after correcting them one move at a time?**

```text
Input       Output
1           10.000000 6.000000 2.000000
3 4 0.5 1   3.000000
8 4 0
0 6 1
1 8 2
0 5 1
2 4 -1
```

Move 3 uses the new guess 6 of place 1, so place 0 ends at 10, and the four surprises 2, 4, 2, 4 have the average 3.

## Understand The Problem

- `z = -1` means that nothing is left, so the later part of the target is 0.
- One move changes only the guess of the place it left.
- The size of a surprise is measured before the guess is changed.

> **Note:** The robot never needs a finished trip. A guess is corrected with the next guess, which may itself still be poor; both get better together.

## Coming Up With The Solution

### Example 1: two places, alpha 0.5, gamma 1

The guesses are 0 and 0. Move (0, 6, 1): surprise 6, place 0 becomes 3. Move (1, 4, -1): surprise 4, place 1 becomes 2. Move (0, 6, 1): target 6 + 2 = 8, surprise 5, place 0 becomes 5.5. The average surprise is 5.

**Why this example?** The news of the last stretch reaches place 0 only on the second trip, one place further back each time.

### Brute force

The rule of the statement is already one small step for each move. A dictionary with an extra entry for the end, always 0, does it directly.

### Optimal

Copy the first guesses as floats. For each move take 0 or `V[z]`, work out the surprise from the current table, add its size to a total and change `V[s]`. The moves cannot be done all at once with arrays, because a later move reads what an earlier one wrote.

## Writing The Solution

Read the input, call `learn_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(S).

Common mistake: Writing `V[z]` with `z = -1`. Python then reads the last place without any error, and a trip that is over seems to go on.

**Learn from the next guess, but after the end there is no next guess.**
