## Problem

**Follow the barrel day by day and report the spilled and remaining water.**

```text
Input     Output
4 10 3    4 1
8 9 0 0
```

After day 1 there are 5 litres. Day 2 brings 9, which makes 14, so 4 spill and watering leaves 7. Two dry days remove 6, leaving 1.

## Understand The Problem

- The barrel starts empty.
- Each day the rain comes before the watering.
- The barrel never holds more than `cap` or less than 0 litres.

> **Note:** The order of the two steps changes the answer.

## Coming Up With The Solution

### Example 1: a small barrel

Take cap 6, use 2 and rain 9, 1. Day 1: 9 litres make 3 spill, 6 stay, and 4 are left after watering. Day 2: 4 + 1 = 5, nothing spills, and 3 are left. The answer is 3 3.

**Why this example?** It has one day with a spill and one day without.

### Brute force

Move the water one litre at a time. With 1000 days of up to 1000 litres that is about two million small steps, which is wasteful.

### Optimal

Keep `water` and `spilled`. For each day add the rain. If water is above cap, add the extra to spilled and set water to cap. Then subtract use, but keep at least 0.

## Writing The Solution

Read the input, call `rainBarrel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rain-barrel-overflow-and-water-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: subtracting `use` before checking the spill, which saves water that had already fallen out.

**In a simulation, keep the state small and follow the order of the story exactly.**
