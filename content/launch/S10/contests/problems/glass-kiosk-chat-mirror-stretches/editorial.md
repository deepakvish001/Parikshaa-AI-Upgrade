## Problem

**Count the stretches that look the same from behind the glass.**

```text
Input   Output
bodxo   4
```

In `bodxo` the single letters `o`, `x`, `o` are safe. `bod` is safe because `b` and `d` are partners and `o` looks like itself. Nothing longer works.

## Understand The Problem

- A stretch is safe when its first letter is the flip of its last, the second is the flip of the second last, and so on.
- In an odd length stretch the middle letter must be one of `i l o v w x`.
- A message of 3·10^5 letters can have about 4.5·10^10 safe stretches.

> **Note:** This is not an ordinary palindrome: `bob` reads the same both ways but is not safe.

## Coming Up With The Solution

### Example 1: a short message with partner letters

Take `dpqb`. The pair `pq` in the middle is safe. Around it stand `d` and `b`, which are partners, so `dpqb` is safe too. There are no safe single letters, so the answer is 2.

**Why this example?** It shows that safety grows from the centre outwards, one pair at a time.

### Brute force

Check every stretch by flipping it: about n³ work. Even growing from every centre is n² for a message of all `o`.

### Optimal

Safe stretches with the same centre are nested, so we only need the largest radius at each centre. Keep the safe stretch that reaches furthest right. A centre inside it has a mirror centre on the left, and the mirror's radius, cut at the border, is already correct here, because flipping twice returns the same letter. Then grow further by hand. Each successful growth moves the right border, so the total is linear. Add all radii in a 64 bit number.

## Writing The Solution

Read the input, call `countMirror`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glass-kiosk-chat-mirror-stretc-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting any letter be the middle of an odd stretch.

**The radius trick works for any matching rule that survives mirroring.**
