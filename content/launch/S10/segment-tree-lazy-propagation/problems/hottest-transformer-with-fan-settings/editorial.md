## Problem

**Heat transformers by the rate of their fan setting, change settings on ranges and report the hottest of a range.**

```text
Input      Output
3 5        50
5 2 -1     60
50 40 45   60
2 0 1
3 1 3
1 1 3 4
3 1 3
2 1 2 2
3 2 3
```

The second transformer heats by 5 an hour and overtakes the first after four hours, reaching 60.

## Understand The Problem

- The hours do not have the same effect on every transformer: it depends on the fan setting at that moment.
- A fan change keeps the temperature and changes only future hours.
- Rates can be negative, so a temperature can fall.

> **Note:** The transformer that is hottest now may not be the hottest after the next load.

## Coming Up With The Solution

### Example 1: an overtake

Rates are 0, 4, 1. Two transformers are at 20 (setting 0) and 12 (setting 1). The node keeps 20 for setting 0 and 12 for setting 1. After 3 hours the values are 20 and 24, so the leader changed. Then set both to setting 2: the two classes merge into one, and the node keeps 24.

**Why this example?** The leader changes during a load. One stored maximum could not show that.

### Brute force

Store each temperature and setting and walk the range for every operation, which is up to 900 million steps.

### Optimal

Transformers with the same setting always change by the same amount, so only the hottest of each setting matters. A node keeps three maxima. A tag describes what happened to a whole node: for each old setting, the new setting and the heat gained. A load keeps settings and adds `rate[s] * h`. A fan change sends all three settings to `s` with no gain. When two settings land on the same one, take the larger. To join an old tag with a new one, look up the new tag at the setting the old tag ends in: add that gain and take that target. Each operation is O(log n).

## Writing The Solution

Read the input, call `hottest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hottest-transformer-with-fan-s-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: Reading the new gain by the original setting. It must be read by the setting after the old tag.

**If few states exist, keep the answer per state and let the tag be a table from states to states.**
