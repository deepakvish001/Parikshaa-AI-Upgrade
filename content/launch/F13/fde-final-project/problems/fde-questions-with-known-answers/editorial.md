## Problem

**Say how good the helper is, in numbers that Meenal can trust and with a list of what to mend.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}], "rules": [{"id": "R1", "text": "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees."}], "golden": [{"id": "G1", "kind": "rule", "question": "What is the fine for no lights?", "want": [["250"], ["fine", "penalty"]], "source": ["R1"], "replies": [{"text": "The fine is 250 rupees.", "sources": ["R1"]}]}, {"id": "G2", "kind": "refuse", "question": "What is the fine for a car?", "want": null, "source": [], "replies": [{"text": "", "sources": []}, {"text": "", "sources": []}, {"text": "", "sources": []}, {"text": "", "sources": []}, {"text": "The fine is 250 rupees.", "sources": ["R1"]}]}], "before": {"G1": true, "G2": false}}

Output
{"failed": {"G2": "answered"}, "kinds": {"refuse": [0, 1], "rule": [1, 1]}, "percent": 50, "shaky": ["G2"], "worse": []}
```

In sample 1 `G1` passes three times. `G2` must not be answered, but the third run answers it. So `G2` failed with `"answered"`, and it is shaky, because two of its three answers were right.

## Understand The Problem

- `failed` holds the first fault, so that somebody knows where to begin.
- `shaky` is not a third state: these questions have failed too.
- `worse` needs last week's result. Without it, a better total can hide a new fault.

> **Note:** When the clerks ask something new, add it to the set. Meenal decides what is right, not the model and not you.

## Coming Up With The Solution

### Example 1: a set of three

Two questions pass, one gives 50 instead of 500 in one run of three. The kinds say `[2, 2]` and `[0, 1]`, and 2 of 3 is 66 percent. If `50` were looked for as a piece of text, an answer with 500 would satisfy a question that wants 50.

**Why this example?** One share and one phrase show both the rounding and the whole words.

### Brute force

Ask everything first and keep a table of marks, then compute every result from the table with its own loop. It is a good way to check the quick version, but it walks over the table many times.

### Optimal

For each item ask three times and judge each answer at once. The list of three verdicts gives everything: no fault means passed, the first fault goes into `failed`, one or two faults mean shaky. Count by kind on the way. At the end the percent is a division of whole numbers.

## Writing The Solution

Read the input, call `score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · w) and the extra space is O(q).

Common mistake: Stopping at the first wrong answer to save calls. Then nobody knows whether the question is wrong always or sometimes, and the two are mended in different ways.

**Ask often, count by kind, and never round up to 100.**
