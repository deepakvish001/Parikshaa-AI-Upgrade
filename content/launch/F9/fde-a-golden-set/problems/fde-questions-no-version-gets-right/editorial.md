## Problem

**Give each test run a core score and a hard score, while questions move between the groups by their last results.**

```text
Input
1
{"out_after": 2, "back_after": 1, "runs": [{"G1": true, "G2": false, "G3": true}, {"G1": false, "G2": true}, {"G1": true, "G2": true, "G3": false}]}

Output
{"hard": [], "runs": [{"core": [2, 3], "hard": [0, 0]}, {"core": [1, 2], "hard": [0, 0]}, {"core": [2, 3], "hard": [0, 0]}]}
```

G1, G2 and G3 each fail once, and `out_after` is 2. Nobody moves, the hard counts stay [0, 0], and the core shows 2 of 3, 1 of 2 and 2 of 3.

## Understand The Problem

- A row belongs to one question and to its own runs, not to the calendar.
- `passed` in the hard group is good news: a version has learned something new.
- `asked` can change from run to run in both groups, so never show the share alone.

> **Note:** Tell the customer both numbers together: "core 44 of 45, hard 1 of 5". One number alone invites the wrong question.

## Coming Up With The Solution

### Example 1: a photo question with `out_after` 3 and `back_after` 2

It fails, fails, passes, fails, fails, fails. The pass sets the row to 0, so it leaves the core only after the sixth run. Then it passes twice and is in core again from the ninth run on.

**Why this example?** It shows both kinds of rows and a row that is broken.

### Brute force

For each run and each question, replay everything before it to find its group. With 60 runs of 200 questions that repeats the same work about thirty times.

### Optimal

Remember for each question its group and the length of its present row. In each run add it to the counts of its group, then make the row longer or set it to 0, and move the question when the row is long enough. A question that was not asked is not touched.

## Writing The Solution

Read the input, call `score_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total results) per case and the extra space is O(q).

Common mistake: Moving first and counting after. The core score then goes up exactly when more questions fail.

**Decide who belongs to a group before you look at the result that you are counting.**
