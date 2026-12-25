## Problem

**Find the smallest digit that makes the code valid, and how many digits do.**

```text
Input   Output
5?72    2 3
```

In `5?72` the `?` is third from the right, so it is tripled. The known digits add to 14. The `?` must count 6, and 2, 5 and 8 do, because 3 times each gives 6, 15 and 24.

## Understand The Problem

- Positions are counted from the right end, not from the left.
- Only one digit is missing, so there are just ten things to try.
- A tripled position can accept three digits, or none.

> **Note:** A large product is added digit by digit: `24` counts as 6, not 15.

## Coming Up With The Solution

### Example 1: the mark is tripled

Take `?99`. The two nines are at positions 1 and 2, so they count 18. The mark is at position 3, so it can count only 0, 3, 6 or 9. The totals would be 18, 21, 24 or 27. None of them ends in 0, so the answer is `-1 0`.

**Why this example?** It shows that some codes cannot be repaired at all.

### Brute force

Put each digit into the string and recompute the whole code. This is ten passes over 100000 characters, which works but repeats the same additions.

### Optimal

The known digits always count the same, so add them once. Remember the position of the mark. Then test each digit with the rule of that position and keep the first one that works and the number that work.

## Writing The Solution

Read the input, call `fitDigit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smudged-parcel-code-digit-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using the plain digit for the mark when its position is tripled, or stopping at the first digit that fits.

**When only one small thing is unknown, fix the rest and try every value.**
