## Problem

**For each stretch, say which design is left over after pairing: none, exactly one, or several.**

```text
Input         Output
6 4           9
4 9 4 7 9 7   0
1 3           -1
1 6           7
2 4
1 5
```

Stretch 1..3 holds 4 9 4, so the two 4s pair and 9 stays. Stretch 1..6 holds every design twice. Stretch 2..4 keeps three designs. Stretch 1..5 keeps only 7.

## Understand The Problem

- A design is left over when its count in the stretch is odd.
- Only one left-over design is named. Two or more give `-1`.
- Design numbers are large, but at most `n` of them are different.

> **Note:** Pairs cancel under xor, so prefix xor gives the value of any stretch at once.

## Coming Up With The Solution

### Example 1: numbers that trick a plain xor

Take the row 1 2 3. The xor of the numbers is 0, yet all three designs are left over. With random tags, the xor of the three tags is a fresh 64-bit number. It is not 0 and it is not the tag of any design, so the answer is -1.

**Why this example?** It shows that the design numbers themselves are bad tags, because they have patterns.

### Brute force

Walk over each stretch and toggle designs in a set. This is over a billion steps.

### Optimal

Give every distinct design a random 64-bit tag and remember which design owns each tag. Build the prefix xor of the tags. For a stretch, xor the two prefixes. Zero means nothing is left. If the result is a known tag, one design is left. Otherwise several are left. A wrong answer needs a random 64-bit collision, which practically never happens.

## Writing The Solution

Read the input, call `lonelyDesigns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:earring-row-single-design-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: xoring the design numbers and trusting the result, since different designs can cancel.

**When xor must tell sets apart, feed it random tags and not the raw values.**
