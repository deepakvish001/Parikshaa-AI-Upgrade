## Problem

**Say whether the screen text could be the word with some letters repeated.**

```text
Input      Output
priya      YES
ppriiyaa
```

The screen ppriiyaa shows p twice, then r, then i twice, then y, then a twice. Squeezed with care, it holds p, r, i, y, a in this order, which is the word priya.

## Understand The Problem

- `word` is what the student meant, and `typed` is what appeared.
- A letter may show up more times than in the word, never fewer.
- No new letter can appear, and the order cannot change.

> **Note:** A repeat is only a copy of the screen letter just before it, not of any letter seen long ago.

## Coming Up With The Solution

### Example 1: a double letter that is too short

Take word `look` and screen `llok`. The l matches, the second l repeats it, and the o matches. Now k arrives, but the word still waits for its second o. k is not a repeat of o, so the answer is `NO`.

**Why this example?** Both strings show the letters l, o, k in order, yet one o is missing. Only counting letter by letter catches it.

### Brute force

For every screen letter, keep the set of all places in the word that can be reached. It can cost 100000 times 100000, too slow.

### Optimal

Keep `i` on the word. Read the screen letter by letter. If it equals `word[i]`, take it and move `i`. If not, it must equal the screen letter just before it, else answer `NO`. At the end, `i` must be at the end of the word. Taking a matching letter at once is safe, because any later copy can still count as a repeat.

## Writing The Solution

Read the input, call `couldBeTyped`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-held-key-name-check-run]]

The time complexity is O(|word| + |typed|) and the extra space is O(1).

Common mistake: forgetting the last check. Then a screen that stops early is accepted.

**Match the word first, excuse repeats second, and finish only when the word is used up.**
