## Problem

**Say how many of the needed facts each search finds within the first `k`, for whom, and what got worse.**

```text
Input
2
{"questions": [{"id": "Q1", "lang": "hi", "needs": [["C10"]]}, {"id": "Q2", "lang": "en", "needs": [["C20"]]}, {"id": "Q3", "lang": "en", "needs": []}], "before": {"Q1": ["C10", "C30"], "Q2": ["C31", "C32", "C20"], "Q3": ["C30"]}, "after": {"Q1": ["C31", "C32", "C10"], "Q2": ["C20"], "Q3": []}, "k": 2}
{"questions": [{"id": "Q1", "lang": "hi", "needs": []}], "before": {"Q1": []}, "after": {"Q1": ["C10"]}, "k": 3}

Output
{"made_up": [1, 0], "recall": {"all": [50, 50], "en": [0, 100], "hi": [100, 0]}, "worse": ["Q1"]}
{"made_up": [0, 1], "recall": {}, "worse": []}
```

The total stays at 50 percent. The table for each language shows that English won what Hindi lost, and `worse` names Q1.

## Understand The Problem

- A need is met by any one of its copies.
- A failed search is an empty result, not a question to leave out.
- Questions without an answer are counted apart: recall cannot see them.

> **Note:** Forty real questions are enough to see a big change, not a change of 2 percent. Keep the set in a file, and run it before every release.

## Coming Up With The Solution

### Example 1: a set of three questions with `k` = 1

Q1 has two needs and one is met, Q2 has one need and it is met, Q3 has none and got a result. The recall is 2 of 3, 67, and `made_up` goes up by one. By questions it would be the mean of 50 and 100, which is 75: another number, so the report must say which it is.

**Why this example?** It shows that needs are counted, not questions.

### Brute force

For every group of the report collect its needs and count them from the beginning, once for each search. It is right and looks at each question once for each language.

### Optimal

One pass. For each question count the needs that share an ID with the first `k` results, for both searches. Add to `all` and to the language, compare the two counts for `worse`, and make percents at the end.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R) per case, with R the size of the results and needs and the extra space is O(L + n).

Common mistake: Calling a question solved when anything right was found. The caller hears the amount and never learns which form to bring.

**One average is not a report: show for whom it changed.**
