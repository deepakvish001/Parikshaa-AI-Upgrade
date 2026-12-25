## Problem

**Count the pairs of cards that match after turning and rearranging.**

```text
Input   Output
5       2
abb
ddc
ccd
ab
yx
```

Turning abb twice gives cdd, the letters of ddc. ab and yx match after 23 turns. ccd has two of the lower letter and one of the next, and no other card does. So there are 2 pairs.

## Understand The Problem

- A turn moves all letters of one card together.
- Rearranging means the order of letters never matters.
- The wheel is a circle, so `z` goes to `a`.

> **Note:** With 100000 cards the answer can be near 5 billion.

## Coming Up With The Solution

### Example 1: a match across the end of the wheel

Take `zza` and `bba`. The first has two `z` and one `a`. One turn gives two `a` and one `b`. `bba` has two `b` and one `a`. Turning `zza` twice gives `bbc`, two `b` and one `c`, not `a`. No turn works, so they do not match. Now take `aab` instead of `bba`: one turn of `zza` gives `aab`, so they match.

**Why this example?** It shows that the letter after `z` is `a`, and that which letter is doubled matters.

### Brute force

Try all 26 turns for every pair and compare. With 100000 cards there are about 5 billion pairs, far too slow.

### Optimal

Write each card as 26 counts. One turn rotates this list by one place. So matching cards have lists that are rotations of each other. Pick one fixed rotation as the key, such as the largest. For each card, add the number of earlier cards with the same key, then store the key.

## Writing The Solution

Read the input, call `matchingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:letter-wheel-matching-cards-run]]

The time complexity is O(total length + n · 26²) and the extra space is O(n · 26).

Common mistake: turning the smallest letter into `a`. For `az` this keeps `az`, but `az` also matches `ab`.

**To group things that are the same under some change, give each one a single standard form.**
