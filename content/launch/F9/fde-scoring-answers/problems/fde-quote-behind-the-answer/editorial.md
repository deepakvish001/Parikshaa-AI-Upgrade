## Problem

**Judge each answer together with the line that should prove it.**

```text
Input
1
{"pages": ["Site engineer. Led a team of 12 people.", "Referee: Anil Rao led a team of 40."], "questions": [{"id": 1, "key": {"answer": "Yes", "pages": [1]}, "reply": {"answer": "yes", "quote": "Led a team of 12 people.", "page": 1}}, {"id": 2, "key": {"answer": "Yes", "pages": [1]}, "reply": {"answer": "yes", "quote": "Anil Rao led a team", "page": 2}}, {"id": 3, "key": {"answer": "12", "pages": [1]}, "reply": {"answer": "40", "quote": "led a team of 40.", "page": 2}}]}

Output
{"answers_right": 2, "can_be_shown": 1, "verdicts": {"1": "good", "2": "wrong place", "3": "wrong answer"}}
```

Two answers are right, but one of them points at the referee, so only one can be shown.

## Understand The Problem

- `answers_right` and `can_be_shown` are two numbers, and the space between them is the risk for Yusuf.
- `made up` is the worst of the source faults: nobody ever wrote that line.
- `wrong page number` is the mildest: the line is true and only the way to it is wrong.

> **Note:** The page of the key comes from a person. If two pages hold the fact, both belong in the key, or good replies are marked down.

## Coming Up With The Solution

### Example 1: a fact that stands twice

Pages 1 and 3 both say "site engineer since May 2019", and the key has page 3. The reply quotes this line with page 1. It stands on page 3 too, so it is no wrong place, only a wrong page number.

**Why this example?** It shows why one must know all pages that hold the quote, and not only the first.

### Brute force

Cut each page into words and slide the quote along it. It is exact, but for every place it compares a whole list of words.

### Optimal

Tidy the pages once. For a quote collect the numbers of all pages that hold it with a space on both sides. Is the set empty, is it empty after `& key`, is the named page in it: these three questions give the verdict.

## Writing The Solution

Read the input, call `check_quotes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(questions · page text) and the extra space is O(page text).

Common mistake: Using plain `in` without the spaces. Then "team of 1" is proved by "team of 12", and a wrong claim gets a green mark.

**Score the answer and its source apart, and show only what passes both.**
