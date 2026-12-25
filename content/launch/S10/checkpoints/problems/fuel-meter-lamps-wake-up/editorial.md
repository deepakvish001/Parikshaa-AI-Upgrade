## Problem

**Count the lamps that go from dark to lit while a 19-digit meter counts from L to R.**

```text
Input     Output
1         4
102 105
```

From 102 the meter shows 103, 104 and 105, and these three steps wake 1, 1 and 2 lamps.

## Understand The Problem

- Only the change from dark to lit counts, not the change to dark.
- A carry moves several digits in the same litre, and each of them counts.
- The leading zeros are lit too, so a digit going from 0 to 1 wakes nothing.

> **Note:** The answer depends only on how often each digit moves from d to the next digit.

## Coming Up With The Solution

### Example 1: a carry into the tens

Take 8 to 11. The step 8 to 9 wakes nothing. The step 9 to 10 wakes 1 lamp in the units (9 to 0) and nothing in the tens (0 to 1). The step 10 to 11 wakes nothing in the units. The total is 1.

**Why this example?** It shows a carry, and also steps that wake nothing at all.

### Brute force

Count up litre by litre. The range can hold 10^18 litres, so this never ends.

### Optimal

The ten moves of a digit wake 0, 4, 1, 1, 2, 1, 1, 4, 0, 1 lamps, 15 in a full round. Place j moves q = N // 10^j times between 0 and N, so it wakes q // 10 full rounds and then the first q % 10 moves. Add this over the places to get F(N). The answer is F(R) - F(L).

## Writing The Solution

Read the input, call `lampsLit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fuel-meter-lamps-wake-up-run]]

The time complexity is O(19 · t) and the extra space is O(1).

Common mistake: halving the number of all lamp changes. Lamps that go dark and lamps that wake are equal only if both ends light the same number of lamps.

**Count how often each digit moves, not each number that passes.**
