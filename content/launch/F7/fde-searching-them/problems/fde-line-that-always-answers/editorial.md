## Problem

**Find the score from which answering is worth its risk, and stay silent below it.**

```text
Input
2
{"marked": [[80, true], [40, false], [60, true], [20, false]], "wrong_cost": 5, "miss_cost": 1, "asks": [[["CYC/2", 30], ["PEN/14", 75]], [["PON/7", 45]]], "most": 3}
{"marked": [], "wrong_cost": 5, "miss_cost": 1, "asks": [[["PEN/14", 90]]], "most": 3}

Output
{"bar": 60, "cost": 0, "replies": [["PEN/14"], []]}
{"bar": null, "cost": 0, "replies": [[]]}
```

The good calls have 80 and 60, the others 40 and 20. The bar 60 separates them at no cost, and a new call with 45 gets nothing.

## Understand The Problem

- The bar is compared with `>=`, both on the marked calls and on the new ones.
- Two calls with one score cannot be told apart.
- `null` is a real answer: this search is not ready to speak.

> **Note:** The two costs come from the customer. Ask: "How many callers sent away would you accept for one who hears a wrong rule?"

## Coming Up With The Solution

### Example 1: marked calls 90 good, 70 not good, 60 good, 60 good

Wrong costs 2, a miss costs 1. Never answering costs 3. The bar 90 costs 2. The bar 70 lets the wrong one in: 4. The bar 60 brings in both good calls at once: 2. The bars 90 and 60 are equal, so 90 stays.

**Why this example?** It shows the cost going down, up and down again, so you may not stop at the first rise.

### Brute force

Try every bar and add the costs of all marked calls each time. Clear, and quadratic.

### Optimal

Begin with never answering: the cost is all the misses. Then go down through the different scores. All calls of a score join at once: a good one takes away a miss, another adds a wrong answer. Keep the bar when the cost becomes strictly smaller. Then filter, sort and cut the new results.

## Writing The Solution

Read the input, call `answer_or_admit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m + r log r) per case, with m marked calls and r results and the extra space is O(m).

Common mistake: Setting the bar by a feeling, 0.7 for example. After the next change of the model the scores move, and nobody knows what 0.7 meant.

**"Nothing good enough" is an answer, and marked calls tell you when to give it.**
