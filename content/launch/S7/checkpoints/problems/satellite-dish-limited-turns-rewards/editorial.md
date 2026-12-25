## Problem

**Choose where the dish points each hour, within the fuel limit, to receive the most.**

```text
Input   Output
4 2     19
5 0 0
0 0 9
0 8 0
6 0 0
```

The plan stays on 0 for 5, moves to 1 for 0 and 8, and returns to 0 for 6. It spends 2 units and gets 19.

## Understand The Problem

- The dish starts on planet 0 before hour 1.
- Turning happens at the start of an hour and costs the distance.
- Unused fuel is worth nothing.

> **Note:** A turn from 0 to 2 costs 2, the same as going through the middle, so the middle is a useful stop.

## Coming Up With The Solution

### Example 1: two hours and one unit of fuel

Take k equal to 1 and hours 1 5 9 and 1 5 9. Planet 2 needs 2 units, so it is out of reach. Turning to planet 1 before hour 1 gives 5 and 5, a total of 10. Staying gives 2.

**Why this example?** The fuel limit, not the reward, decides which planets are possible.

### Brute force

Try all three planets for each hour and throw away plans that use too much fuel. That is 3 to the power n plans, impossible for 10000 hours.

### Optimal

What matters after an hour is where the dish points and how much fuel is gone. Keep the best total for each such pair. For the next hour, a planet p can come from any planet q by paying the distance between them. Add this hour's reward. Only the previous hour's table is needed. The answer is the largest value in the final table.

## Writing The Solution

Read the input, call `mostData`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:satellite-dish-limited-turns-r-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: letting the dish start anywhere for free, or counting turns instead of fuel.

**A limited resource becomes one more dimension of the state.**
