## Problem

**Find the test questions whose answer the prompt gives away, and count the score without them.**

```text
Input
1
{"limit": 75, "callbacks": {}, "examples": [{"id": "E1", "call": "C1", "text": "White fly on cotton, what to spray?"}], "golden": [{"id": "G1", "call": "C7", "text": "white fly on cotton what to spray today", "passed": true}, {"id": "G2", "call": "C8", "text": "seed rate for onion", "passed": true}, {"id": "G3", "call": null, "text": "yellow spots in paddy", "passed": false}, {"id": "G4", "call": "C9", "text": "rain before harvest", "passed": true}]}

Output
{"clean": [2, 3], "leaks": [["G1", "E1"]], "shown": [3, 4]}
```

G1 shares 7 of 8 words with E1, more than 75 percent, so it is leaked. The other three stay, and one of the three passes that were shown disappears with G1.

## Understand The Problem

- `call` tells where a question comes from; the text tells how it is put. A leak can be seen in either.
- `callbacks` may take several steps to the first call of a talk.
- The named example is the first that fits, so that a person can check it quickly.

> **Note:** Word overlap is a rough tool. "Seed rate for onion" and "seed rate for gram" share three of five words and are different questions, so somebody should look at the list before questions are dropped.

## Coming Up With The Solution

### Example 1: a prompt with one example and a limit of 60

The example says "leaf curl in chilli". "Leaf curl chilli" has 3 common words of 4 in all, 75 percent, and is leaked. "Chilli price" has 1 of 5, 20 percent, and stays, unless its call belongs to the same talk.

**Why this example?** It uses both reasons and a clear yes and no by words.

### Brute force

Join the calls of a talk into groups, and compare each word of each question with each word of each example. It works, but it cleans every example again for every question.

### Optimal

Clean each example once and follow its call back to the first one. For each question do the same, then go through the examples in order and stop at the first with an equal first call or enough common words. Missing calls never match. Compare in whole numbers, `100 * common` with `limit * all`.

## Writing The Solution

Read the input, call `find_leaks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g * e * w) per case and the extra space is O((g + e) * w).

Common mistake: Looking for equal texts only. The same farmer's question in Hindi and in English has not one word in common.

**Trust a score only after you know that the answers were not in the prompt.**
