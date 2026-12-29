## Problem

**Put a letter together from pieces that repeat a little, within a fixed number of tokens.**

```text
Input
2
{"per_call": 50, "room": 200, "pieces": [["I lost one silver tea str", "length"], ["lver tea strainer and a coat. Thank", "length"], [" you.", "end"]]}
{"per_call": 50, "room": 200, "pieces": [["Dear Sir. I lost a sitar", "length"], ["st a sitar", "length"]]}

Output
{"calls": [[0, 50], [25, 50], [48, 50]], "text": "I lost one silver tea strainer and a coat. Thank you.", "whole": true}
{"calls": [[0, 50], [24, 50]], "text": "Dear Sir.", "whole": false}
```

Case 1 joins three pieces to one clean letter. Case 2 goes in a circle, so it stops and gives back only what is a full sentence.

## Understand The Problem

- `"length"` is not an error. It says: there is more.
- The limit of a call is the smaller of `per_call` and what is left.
- An unfinished letter is marked as unfinished, so the app can call a person.

> **Note:** If many letters need three calls or more, do not only raise the limit. Ask for the list of things as records and let your own code write the letter.

## Coming Up With The Solution

### Example 1: a short list from a school bag

The letter is "a red box, a blue box", and the next piece is "a blue box, a cap". The text "a blue box" has 10 characters and stands on both sides, so only ", a cap" is added. Had the piece begun with "x, a cap", the single "x" would stay, and we would read "boxx".

**Why this example?** It shows the price of the rule: below 8 characters a real repetition is kept, because losing a letter is worse than seeing one twice.

### Brute force

Try each place in the letter where the repetition could begin. This finds the longest first as well.

### Optimal

Loop while tokens are left. Ask with the smaller limit, take off the tokens used, look for the overlap from the longest length down to 8, and add the rest. Then ask about the stop word first, and only after it whether something was added. Outside the loop, cut after the last end mark.

## Writing The Solution

Read the input, call `write_letter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · n²) per case and the extra space is O(n).

Common mistake: Cleaning the pieces with `strip`. The space at a cut is part of the letter.

**A cut text is half a success: go on, but with a limit, and never hide that the end is missing.**
