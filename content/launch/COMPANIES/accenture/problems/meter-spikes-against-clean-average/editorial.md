## Problem

**Count the days whose use is more than k above the average of the normal days before them.**

```text
Input            Output
5 5              1
10 12 30 14 16
```

10 and 12 are normal. 30 is far above their average 11, so it is a spike and is left out. 14 and 16 are then compared with a calm average and are normal.

## Understand The Problem

- `use[i]` is the reading of one day, in order.
- A spike is counted and then forgotten.
- The first day can never be a spike.

> **Note:** The average depends on the decisions you made before, so you cannot compute it from the input alone.

## Coming Up With The Solution

### Example 1: two high days in a row

Take k = 1 and the readings 3, 9, 9, 4. Day 2 is a spike, because 9 is more than 4. The average stays 3, so day 3 is a spike too. Day 4 is 4, exactly 1 above 3, so it is normal. The answer is 2.

**Why this example?** The second 9 is still a spike only because the first 9 was left out of the average.

### Brute force

Keep a list of normal days and add it up for each new day. With 100000 days that is about 5 billion additions.

### Optimal

The average needs only the sum and the number of normal days. For each new value, test `value * days > total + k * days`. This avoids fractions. If it is true, count a spike. If not, add the value to `total` and 1 to `days`. The products reach about 10^14, so use 64 bits.

## Writing The Solution

Read the input, call `countSpikes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meter-spikes-against-clean-ave-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding every reading to the sum. Then one large spike lifts the average and hides later spikes.

**Keep two numbers, and let only accepted values change them.**
