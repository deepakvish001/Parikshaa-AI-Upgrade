## Problem

**Run a call only if it is the very call that was on the card, and only once.**

```text
Input
1
{"cards": {"Y1": {"tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}, "Y2": {"tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}}, "calls": [{"yes": "Y1", "tool": "place_order", "args": {"bags": 80, "item": "sugar", "mill": "Kisan Sugar"}}, {"yes": "Y1", "tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}, {"yes": "Y2", "tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 800}}, {"yes": null, "tool": "place_order", "args": {"mill": "Kisan Sugar", "item": "sugar", "bags": 80}}]}

Output
[{"run": true}, {"run": false, "why": "used"}, {"fields": ["bags"], "run": false, "why": "changed"}, {"run": false, "why": "no yes"}]
```

The first call matches card Y1 and uses it up. After that Y1 is good for nothing, 800 bags are a change on Y2, and the last call has no yes.

## Understand The Problem

- An argument that only one side has is a change, even when it is `null`.
- A changed call does not use up the yes.
- The order of the names inside a dict means nothing.

> **Note:** Real systems often store a hash of the fixed text instead of the text. The rule is the same.

## Coming Up With The Solution

### Example 1: a signed cheque: the amount on it is part of what was signed

The card says 2 bags on credit `false`. A call with `on_credit` missing: changed. A call with 2 bags and `false`: runs. The same once more: used.

**Why this example?** It shows the three different answers for one and the same yes.

### Brute force

Walk through both values side by side and compare the types before the contents at each step. It is right, but it is a lot of code for one question.

### Optimal

Write each value with `json.dumps(value, sort_keys=True)` and compare the texts. Take the names from both sides. Add the yes to the used ones only in the branch that runs the call.

## Writing The Solution

Read the input, call `gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * a) per case and the extra space is O(n).

Common mistake: Using `==` on the parsed values. In Python `1 == True`, so a flag can take the place of a number.

**The yes belongs to what the person saw, not to what the agent sends later.**
