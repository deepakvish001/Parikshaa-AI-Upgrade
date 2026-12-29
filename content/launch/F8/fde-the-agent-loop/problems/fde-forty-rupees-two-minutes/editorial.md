## Problem

**Do as many useful steps as forty rupees and two minutes allow, and always keep enough to write the plan.**

```text
Input
1
{"budget": 4000, "deadline": 120, "closing": {"most_paise": 500, "most_seconds": 20}, "start": 0, "steps": [{"name": "hotel prices", "most_paise": 2500, "most_seconds": 40, "paise": 1200, "seconds": 25}, {"name": "train times", "most_paise": 2300, "most_seconds": 30, "paise": 2300, "seconds": 30}]}

Output
{"closed": [55], "did": ["hotel prices", "train times"], "returned": {"left_out": [], "spent": 3500}}
```

After the hotel prices 1200 paise are spent. The train times can cost 2300 and the closing 500, together exactly 4000, so the step is done and the closing begins at second 55.

## Understand The Problem

- Before a step only its most is known, after it the real charge.
- The closing is part of the budget from the first moment.
- A missing bill is not a free step.

> **Note:** The owner sees `left_out` in his weekly report. If `time` stands there every day, faster suppliers help and more money does not.

## Coming Up With The Solution

### Example 1: a visitor who waits for a desert trip

Budget 1000, closing 200. A step of at most 600 fits and costs 100. A step of at most 750 does not: 100 + 750 + 200 is 1050. A step of at most 700 fits exactly.

**Why this example?** It shows the unused money coming back and the exact limit.

### Brute force

For each step add up the money and the seconds of all steps before it again. It is right and easy to check, but it walks over the same steps many times.

### Optimal

Take the closing off both limits at the start. Then go through the steps once: compare `spent` plus the step's most with the money, and the clock plus its most with the time. If both fit, do it and add the real charge. At the end close.

## Writing The Solution

Read the input, call `run_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(1) beside the answer.

Common mistake: Checking `spent < budget` after each step. The limit is seen only when it is broken, and nothing is left for the plan.

**Set aside the price of a good ending before you spend the first paisa.**
