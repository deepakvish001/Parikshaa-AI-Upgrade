## Problem

**Say whether a lower score comes from the sorter or from the complaints that people write now.**

```text
Input
1
{"last": {"late": {"came": 100, "checked": 10, "right": 9}, "spilt": {"came": 100, "checked": 10, "right": 7}}, "now": {"late": {"came": 100, "checked": 10, "right": 9}, "spilt": {"came": 300, "checked": 30, "right": 21}}, "alarm": 3}

Output
{"last": 8000, "new_kinds": [], "now": 7500, "same_mix": 8000, "verdict": "mix"}
```

Both kinds are as good as before, only the hard one came three times as often. With June's mix the score would still be 80.

## Understand The Problem

- `came` is the weight, `right / checked` is the quality. The people who check may take 50 of each kind.
- The same-mix score changes one thing only, the quality.
- A sorter that got worse can hide behind an easy month, so that question comes first.

> **Note:** "mix" is not an excuse. It means that the hard kind is now worth work: more examples of it, or a better instruction for it.

## Coming Up With The Solution

### Example 1: an easy month

June has 100 late at 90 percent and 100 spilt at 60, score 75. July has 300 late at 86 and 100 spilt at 56, score 78.5. On June's mix July gives 71, that is 4 points less.

**Why this example?** The plain score rose while every single kind fell.

### Brute force

Put all shares on one common denominator and compare by multiplying crosswise. With 40 kinds the denominator has about a hundred digits; Python bears it, but nobody likes to read it.

### Optimal

Write one function `score(mix, quality)`. It adds `came` of the mix times the share right of the quality, takes the mix's own numbers for a kind the quality does not know, and divides by all `came`. Call it three times, compare exactly, and round at the very end.

## Writing The Solution

Read the input, call `why_it_fell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) per case and the extra space is O(k).

Common mistake: Looking at the plain score first and going home when it did not fall. Exactly in an easy month a damaged sorter stays unseen.

**Hold the mix still, and you see the sorter; hold the sorter still, and you see the mix.**
