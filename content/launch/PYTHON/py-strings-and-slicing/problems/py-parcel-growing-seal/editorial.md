## Problem

**How do you move each letter forward by a shift that grows with every letter, keeping its case?**

```text
Input       Output
2           [Bd-c]
1           [Bpz 12 df]
Ab-z
0
Box 12 ab
```

With `k = 1` the three letters of `Ab-z` move 1, 2 and 3 places, giving `B`, `d` and `c`. The hyphen is copied and does not count.

## Understand The Problem

- Only letters are moved and only letters raise the shift.
- The shift can be huge, so it must be reduced modulo 26.

> **Note:** capitals and small letters are two separate circles of 26.

## Coming Up With The Solution

### Example 1: a short label

Take `k = 2` and the label `y9Y`. The first letter `y` has place 24. Adding 2 gives 26, and `26 % 26` is 0, so it becomes `a`. The digit `9` is copied. `Y` is the second letter, so it moves 3: 24 plus 3 is 27, place 1, which is `B`. The result is `a9B`.

**Why this example?** both letters wrap around and a digit sits between them.

### Brute force

Keep the alphabet in a string and step through it one place at a time, jumping to the start after the last letter. It is correct once the shift is reduced by 26, but it needs up to 25 steps for a letter.

### Optimal

`ord` gives the number of a character and `chr` gives the character of a number. Subtract the number of `a` or `A` to get a place from 0 to 25, add the shift, take `% 26`, and add the base back. Collect the characters in a list and join them at the end. Raise the shift only inside the letter branch.

## Writing The Solution

Read the input, call `seal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) per label and the extra space is O(length).

Common mistake: subtracting 26 once instead of using `%`, which fails as soon as the shift is larger than 26.

**Go to 0..25 with `ord`, wrap with `%`, and come back with `chr`.**
