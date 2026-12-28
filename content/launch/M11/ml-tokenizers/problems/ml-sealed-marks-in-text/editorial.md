## Problem

**Turn a text with sealed marks into tokens, so that allowed marks are one token each and only the text between them is cut by the table.**

```text
Input                      Output
1                          3
2 2 8                      300 100001 301
97 98 300
300 99 301
100001 1 3 60 101 62
100002 0 2 60 98
97 98 60 101 62 97 98 99
```

`<e>` splits the text into `ab` and `abc`, which give 300 and 301, with 100001 between them.

## Understand The Problem

- A mark that is switched off does not split anything.
- Two marks side by side have an empty piece between them, which gives no token.
- Mark numbers and join numbers never overlap.

> **Note:** This is also a matter of safety. If a user types the letters of an end mark and it is allowed there, the model believes that the text has ended.

## Coming Up With The Solution

### Example 1: marks `<a` and `<a>`, both on

The text is `b<a>b<a`. Place 0 is plain. At place 1 both marks fit and the longer `<a>` wins, so the piece `b` closes and the mark is written. Place 4 is plain. At place 5 only `<a` fits. The answer is `b`, `<a>`, `b`, `<a`: 4 tokens.

**Why this example?** The same letters give a different mark, depending on what follows them.

### Brute force

At each place compare all marks and keep the longest that fits. That is right and fast enough for a few marks; reading the whole join table from the top for every step of a piece is the slow part.

### Optimal

Drop the marks that are off and sort the rest by falling length, so the first one that fits is the answer for this place. Remember where the open piece began. At a mark, encode the open piece, write the mark's number and jump behind it. After the walk encode the last piece.

## Writing The Solution

Read the input, call `encode_with_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n·g + joins) and the extra space is O(n).

Common mistake: Asking "is it allowed?" after choosing the longest mark. A mark that is off must be invisible from the start.

**Seal the marks first, and let the joins see only what lies between.**
