## Problem

**Send many short answers in few calls, so that the long instructions are paid for less often.**

```text
Input
1
{"answers": [["Asha", 500], ["Bilal", 550], ["Chetan", 300], ["Divya", 1200]], "head": 900, "max_input": 2000, "each_out": 60, "max_output": 300}

Output
{"blank": [], "bundles": [["Asha", "Bilal"], ["Chetan"]], "saved": 900, "teacher": ["Divya"]}
```

Asha and Bilal share a call, Chetan starts the next, Divya's answer is too long. Two calls instead of three save 900 tokens.

## Understand The Problem

- The instructions count once for each bundle.
- The reply has its own limit, and it grows with the number of answers and not with their length.
- Blank and too long answers leave the open bundle as it is.

> **Note:** Ask the model to repeat each pupil's ID beside the marks. In a bundle a reply can skip one answer, and then marks counted by place slide to the wrong pupil.

## Coming Up With The Solution

### Example 1: a class test with short answers

Head 100, input limit 200, 10 tokens a reply, output limit 30. Answers of 20, 20, 20 and 20 tokens: the first three use 160 of input but all 30 of output, so the fourth opens a new bundle. Saved: 100 × (4 − 2) = 200.

**Why this example?** Here the reply closes the bundle, although the input has room for two more.

### Brute force

Take the longest beginning that keeps both limits, cut it off, and start again on the rest, with fresh sums each time. It is right, and with 1000 answers it adds the same numbers many times.

### Optimal

Walk through the answers once with the tokens used by the open bundle. First set aside the blank and the too long, then test both limits, and open a new bundle only when one of them fails. The saving is the head times the calls you did not make.

## Writing The Solution

Read the input, call `pack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Filling a bundle by its input alone. Everything looks fine until a night with very short answers, when the reply is cut and the last pupils have no marks.

**A bundle has two sides, what goes in and what comes back, and each has its limit.**
