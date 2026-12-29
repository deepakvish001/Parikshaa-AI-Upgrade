## Problem

**Find out from the whole paper how its writer writes dates and numbers, and say so when it cannot be known.**

```text
Input
2
{"dates": ["17/04/2026", "05.05.26", "2026-04-20"], "numbers": ["1.040,750", "860"], "received": "2026-05-20"}
{"dates": ["04-17-2026"], "numbers": ["2,500.125"], "received": "2026-05-02"}

Output
{"dates": ["2026-04-17", "2026-05-05", "2026-04-20"], "numbers": [1040750, 860000]}
{"dates": ["2026-04-17"], "numbers": [2500125]}
```

In paper 1 the 17 shows the habit of the dates. The 5 May would be safe even without it, because day and month are equal.

## Understand The Problem

- Two habits for dates, two for numbers, and one judgement for each list.
- A habit is struck out by a single text that it cannot read.
- `None` is a good answer: it sends one field to a person instead of a wrong date to the port.

> **Note:** Often the supplier's older papers show the habit as well. Then it can be stored with the supplier.

## Coming Up With The Solution

### Example 1: three weights

The weights are `1,200`, `800` and `75,5`. With the dot before the fraction `75,5` cannot be read: a group needs three digits. With the comma before it, all three can. So `1,200` is 1.2 kg, which is 1200 thousandths.

**Why this example?** It shows how one odd number changes the meaning of a number that looked clear.

### Brute force

Walk over the characters by hand, with a calendar of your own, and strike out a habit when a text breaks it. The answer is the same, only with much more code to get wrong.

### Optimal

Write one reader for dates and one for numbers, each with the habit as an argument, that return `None` for the impossible. One more function does the rest for both: read the list with each habit, keep the readings without `None`, and compare them place by place.

## Writing The Solution

Read the input, call `read_paper`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d + k) per case, d dates and k numbers and the extra space is O(d + k).

Common mistake: Trying day first and, if that fails, month first, for each date alone. Then one paper is read with two habits.

**Ask what the writer means, not what the text could mean.**
