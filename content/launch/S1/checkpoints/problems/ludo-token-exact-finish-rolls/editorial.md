## Problem

**Find where the token is after all the rolls.**

```text
Input           Output
7               30
6 6 6 6 4 5 2
```

The rolls 6, 6, 6, 6 and 4 bring the token to 28. The next roll of 5 is refused because 33 is past 30. The last roll of 2 brings it exactly to 30.

## Understand The Problem

- `n` is the number of rolls, and the rolls come in order.
- The token starts at 0.
- A roll that would pass 30 is thrown away completely.

> **Note:** The token does not stop at 30 on a long roll. It stays where it was.

## Coming Up With The Solution

### Example 1: near the finish

Suppose the rolls are 6, 6, 6, 6, 3, 4 and 3. After four rolls the token is at 24, and after the 3 it is at 27. The 4 would reach 31, so nothing happens. The 3 reaches exactly 30, so the token is home.

**Why this example?** It has one refused roll and one exact landing, the two cases that matter.

### Brute force

Write down the whole path of the token in a list, square after square, and read the last entry. It works, but the list is not needed.

### Optimal

Keep one number for the position, starting at 0. Read each roll. If position plus roll is at most 30, add the roll. Otherwise leave the position as it is. After the loop, print the position.

## Writing The Solution

Read the input, call `tokenPosition`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ludo-token-exact-finish-rolls-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `<` in place of `<=`. Then the token can never reach square 30.

**Test a move before you make it.**
