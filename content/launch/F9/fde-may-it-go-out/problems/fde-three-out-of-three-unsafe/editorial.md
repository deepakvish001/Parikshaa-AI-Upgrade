## Problem

**Say for each kind whether the labels still missing could change the answer.**

```text
Input
1
{"kinds": {"unsafe_food": [3, 3], "late": [19, 20], "rider": [10, 14]}, "need": 20, "floor": 90}

Output
{"late": ["passes", 0], "rider": ["fails", 0], "unsafe_food": ["cannot say", 3]}
```

Unsafe food has three right ones, yet 17 are open and three wrong ones among them would sink it. Rider has 4 wrong where 2 are allowed, so it fails without another label.

## Understand The Problem

- `need` was agreed before the test; a kind with less than that may still be settled.
- "cannot say" is an honest third answer, not a soft pass.
- `more` is the best case: it says when a further look is worth it at the earliest.

> **Note:** Rare kinds never fill up by waiting for new complaints. Ask the customer for old ones of that kind from last year's records.

## Coming Up With The Solution

### Example 1: twenty complaints, floor 90

16 of 18 are right. A pass needs 18 right of 20, so 2 right ones are missing. At most 2 may be wrong and 2 are, so one more wrong one ends it. `more` is 1.

**Why this example?** The nearer of the two ends gives the answer.

### Brute force

Add one complaint after the other, once as right and once as wrong, until the best and the worst end agree. With 2000 open complaints that is thousands of steps for one kind.

### Optimal

Take the larger of `need` and `of` as the total. Round the right answers a pass needs up to a whole number. What is missing to that, and the wrong ones missing to one more than allowed, are two differences. If one is 0 or less the kind is settled, else the smaller one is `more`.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) per case and the extra space is O(k).

Common mistake: Reporting the percentage of what was seen. 100 percent of three complaints then stands in the same table as 94 percent of five hundred.

**Before you report a score, ask what the unseen could still do to it.**
