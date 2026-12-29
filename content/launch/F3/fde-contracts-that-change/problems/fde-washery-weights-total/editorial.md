## Problem

**Add up the weights that can be read, and name every wagon whose weight cannot be read.**

```text
Input
1
{"limit": 81000, "wagons": [{"no": "BX-10", "kg": 58200}, {"no": "BX-11", "kg": "81500"}, {"no": "BX-12", "kg": "300"}]}

Output
{"over": ["BX-11"], "total": 140000, "unread": []}
```

The three weights of sample 1 give 140000 kg, although two of them are texts. One is above the limit.

## Understand The Problem

- A text of digits, with commas and outer spaces, is a weight.
- `true` is not a weight, although Python treats it as the number 1.
- An unreadable weight is reported, not guessed.

> **Note:** Send the washery's list of unread wagons to the railway too. Two weighbridges with new software explain most of it.

## Coming Up With The Solution

### Example 1: a night with three wagons and a limit of 60000

The weights are `"60,000"`, `61000` and `"NA"`. The first becomes 60000, which is not over the limit. The second is over it. The third goes to `unread`. The total is 121000.

**Why this example?** It has one weight of each fate: fine, over, unread.

### Brute force

Write the readable form as a pattern, split the wagons into two piles, then add and compare in the first pile. It walks the wagons more than once, which is no trouble for 60 wagons.

### Optimal

Put the whole decision into one helper which returns a number or `None`. The loop over the wagons then has three clear cases, and each wagon is looked at once. When a sixth form of weight appears, only the helper changes.

## Writing The Solution

Read the input, call `weigh`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) per night and the extra space is O(w).

Common mistake: Catching every error and using 0. The job runs green again, the freight bill is too small, and nobody knows which wagons are missing from it.

**Be strict about what you accept, and loud about what you refuse.**
