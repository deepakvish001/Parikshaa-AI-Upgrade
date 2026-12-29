## Problem

**Check the promises that were written before the test and name each one that is broken.**

```text
Input
1
{"results": {"late": {"of": 200, "old": 170, "new": 189}, "unsafe_food": {"of": 20, "old": 20, "new": 19}, "cold": {"of": 50, "old": 45, "new": 40}}, "gates": [{"kind": "all", "floor": 85}, {"kind": "unsafe_food", "floor": 95, "drop": 0}, {"kind": "each", "drop": 5}]}

Output
{"failed": [["unsafe_food", "drop"], ["cold", "drop"]], "go": false}
```

Unsafe food reaches its floor exactly and still fails, since it fell by 5 points and no fall is allowed. Cold is caught by the general gate.

## Understand The Problem

- A floor speaks of the new version alone, a drop compares it with the old one.
- `"each"` is for the kinds nobody thought of by name.
- `"missing"` is a reason to stop: no result is not a good result.

> **Note:** Agree on the gates with the customer in writing before the first number is seen. Afterwards every line can be argued a little lower.

## Coming Up With The Solution

### Example 1: a floor of 95

189 of 200 right. 189 · 100 is 18,900 and 95 · 200 is 19,000, so the floor is not reached. With 190 both sides are 19,000 and it is.

**Why this example?** Nothing was divided, so nothing had to be rounded.

### Brute force

Turn each count into an exact fraction and look through the list of gates for every name. It gives the same answer with more work.

### Optimal

Add up the total once and collect the names that have a gate. For each gate make the list of kinds it speaks of: one, the total, or all the unnamed ones in order. Then the same three checks run for each of them, in whole numbers.

## Writing The Solution

Read the input, call `may_it_go`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g + k log k) per case and the extra space is O(k).

Common mistake: Letting a missing kind pass, because a loop over the results never meets it. The most dangerous kind is often the rare one that the test set forgot.

**Walk over the promises, not over the results.**
