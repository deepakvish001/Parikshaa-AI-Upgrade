## Problem

**Find the shortest piece of the text that contains the word as a subsequence.**

```text
Input        Output
axbxcabycz   abyc
abc
```

Reading axbxcabycz, the word abc is first complete at the first c, giving axbxc with 5 letters. The next search finds abyc with 4 letters, and nothing shorter exists.

## Understand The Problem

- The answer is one unbroken piece of the text.
- The letters of the word keep their order, but other letters may stand between them.
- Shortest first, then leftmost; `-` if there is no such piece.

> **Note:** A part that begins at the first matched letter is often too long. A later copy of that letter may give a shorter part with the same end.

## Coming Up With The Solution

### Example 1: a repeated first letter

Take the text `mxmynp` and the word `mn`. Going forward, m is found at place 1 and n at place 5. Walking back from place 5, the first m met is at place 3. So the part is `myn`, with 3 letters instead of 5. The next forward search begins at place 4 and finds no m.

**Why this example?** It shows why one forward scan is not enough and what the backward scan repairs.

### Brute force

Test every piece, shortest first. There are about 200 million pieces for 20000 letters, and each test reads the piece again.

### Optimal

Scan forward with a pointer on the word until it is complete. That position is the earliest end. Scan back from it, matching the word from its last letter; where the first letter is met is the latest start. Keep the part if it is strictly shorter. Restart just after the start, so overlapping parts are still seen.

## Writing The Solution

Read the input, call `smallestPart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shortest-register-part-run]]

The time complexity is O(n · m), m is the length of word and the extra space is O(1) besides the strings.

Common mistake: restarting after the end of the found part. A shorter part may begin inside it.

**Forward finds the end, backward tightens the start, and the next round begins one step later.**
