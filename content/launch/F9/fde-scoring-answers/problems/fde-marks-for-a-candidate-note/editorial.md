## Problem

**Turn Zubin's sheet of marks into one fair number for a note.**

```text
Input
1
{"rubric": {"lines": [{"id": "facts", "weight": 3, "out_of": 2, "must": true}, {"id": "short", "weight": 1, "out_of": 4, "must": false}], "faults": {"age": 10}, "cap": 40}, "notes": [{"marks": {"facts": 2, "short": 1}, "faults": []}, {"marks": {"facts": 2, "short": 1}, "faults": ["age"]}, {"marks": {"facts": 1}, "faults": []}]}

Output
[{"score": 81, "unmarked": []}, {"score": 71, "unmarked": []}, {"score": null, "unmarked": ["short"]}]
```

The first note earns 3.25 of 4 weights, the second loses 10 points for the age, and the third lacks a mark.

## Understand The Problem

- A higher `weight` makes a line more important, a higher `out_of` only makes its steps finer.
- `cap` keeps a pretty note with a false fact from getting a good score.
- `unmarked` tells Zubin what he still has to read.

> **Note:** Agree on the order of the steps with the customer and write it down. The same marks give another number when the cap comes before the faults.

## Coming Up With The Solution

### Example 1: a fresher who has no notice period

Lines: facts weight 2, notice weight 2, short weight 1. Marks: full, `na`, zero. The remaining weight is 3 and 2 are earned: 66.7, so 67. With `na` as zero it would be 40.

**Why this example?** It shows how much one question that does not fit can cost.

### Brute force

Put all marks on one scale of 2520 parts, so that nothing has to be divided before the end. It works for these highest marks, but one line out of 11 would break it.

### Optimal

First look for lines without a mark. Then keep the lines that were asked, add their weights and their exact earned fractions, and go through faults, cap, zero and rounding in the written order. Every line is seen a few times.

## Writing The Solution

Read the input, call `note_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(lines) and the extra space is O(lines).

Common mistake: Reading "na" as 0. The score then punishes the candidate's situation and not the note.

**Decide what each kind of empty means, stay exact, and round once.**
