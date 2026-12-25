## Problem

**Reverse the letters and the digits of the board separately, keeping marks and the case of each slot.**

```text
Input     Output
Ab1-cd2   Dc2-ba1
```

In `Ab1-cd2` the letter slots receive d, c, b, a and the first one stays capital, so it shows `D`. The digit slots receive 2 and 1.

## Understand The Problem

- There are three kinds of characters, and only two of them move.
- A letter carries its name with it, but not its capital form.
- The length of the board does not change.

> **Note:** Deciding the kind of a character needs only comparisons such as `'a' <= c <= 'z'`. A capital and its small letter differ by 32 in the character codes.

## Coming Up With The Solution

### Example 1: a short board with every kind

Take `x9.Y8`. The letters are x, y and the digits are 9, 8. Slot 1 was small and gets y. Slot 2 was a digit and gets 8. The dot stays. Slot 4 was capital and gets X. Slot 5 gets 9. The result is `y8.X9`.

**Why this example?** It has both groups, a mark, and a capital that does not travel.

### Brute force

For every slot, count the characters of the same kind before it and search from the right for the partner. With 100000 slots this is about ten billion checks.

### Optimal

Go through the board once and push each letter, in small form, on one stack and each digit on another. Go through it again. Where the old character was a letter, pop a letter, and turn it into a capital if the old one was a capital. Where it was a digit, pop a digit. Leave marks alone. The last one pushed comes out first, which is exactly the reversal.

## Writing The Solution

Read the input, call `fixNotice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:board-letters-turn-around-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reversing whole characters, so that a capital moves to a new slot.

**Separate what moves from what belongs to the place.**
