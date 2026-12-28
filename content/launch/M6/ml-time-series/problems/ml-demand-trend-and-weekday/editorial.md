## Problem

**Split each day's use into a slow level, a repeating rhythm and what is left.**

```text
Input               Output
1                   16.500000 19.000000 20.500000 22.000000
6 2                 -3.500000 3.500000
10 20 16 24 18 28   0.000000 0.500000 0.000000 -0.500000
```

Day 1 looks at days 0 to 2 with the ends counted half, which gives 16.5. The use was 20, so 3.5 is left for rhythm and leftover.

## Understand The Problem

- A window of one full period holds every place once, so the rhythm cancels inside it.
- With an even period, half of each end day is needed to stay centred.
- Rhythm values sum to 0, so the level keeps the whole height.

> **Note:** The first and last `period // 2` days have no level. Do not invent one for them.

## Coming Up With The Solution

### Example 1: a shop with a rhythm of two days

Use 6, 10, 8, 14, 10 with period 2. The levels are (3 + 10 + 4) / 2 = 8.5, (5 + 8 + 7) / 2 = 10 and (4 + 14 + 5) / 2 = 11.5. The differences are 1.5, -2 and 2.5. Place 0 has -2, place 1 has 2; the leftovers are -0.5, 0 and 0.5.

**Why this example?** The use grows while it swings, and only the level shows the growth.

### Brute force

Add up a whole window for each day. With 30,000 days and a period of 5,000 this is about 125 million additions, too slow in a plain loop.

### Optimal

With running sums, one subtraction gives the mean of any `period` days. For an odd period this is the level. For an even one, the mean of two neighbouring windows gives exactly the half weights at the ends. Then sum and count the differences for each place, divide, and shift by their mean.

## Writing The Solution

Read the input, call `split_layers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Counting places from the first inner day. That day is day `period // 2`, so every value of the rhythm ends up under the wrong place.

**Average over a full period to lose the rhythm, average over a place to find it.**
