## Problem

**Find the smallest largest-pixel change that lets another class draw level, for each class, for any class, and in whole grey levels.**

```text
Input       Output
2           0.000000 13.333333 50.000000
3 2 0       13.333333 14.000000
100 250     -1.000000 0.000000
2 1 0       -1.000000 -1.000000
-1 3 -250
4 1 -300
2 1 1
255
1 0
0 300
```

In case 1 the second pixel stops at 255 after 5 levels, so the first pixel must do the rest and r is 13.33. Without the wall it would seem to be 10.

## Understand The Problem

- Being level with class `y` already counts, so a gap of 0 gives 0.
- Each rival has its own best photo; they are solved one by one.
- `whole` is the answer for whole steps, not the rounded value of `best`.

> **Note:** This is why a fairly good model can fail on photos that look the same to us: thousands of pixels each add a little, all in the harmful direction.

## Coming Up With The Solution

### Example 1: two pixels, one near white

The rival is 30 behind, v = (4, -1), x = (250, 90). The rooms are 5 and 90. Up to r = 5 both work: gain 25. After that only the second works, 1 a level. So r = 5 + 5 = 10.

**Why this example?** The strong pixel runs out first, so the plain division 30 / 5 = 6 is too hopeful.

### Brute force

Try every whole r from 0 to 255 and add up all pixels each time. That is right, but it does 256 passes for every rival.

### Optimal

For a fixed r every pixel acts alone: it moves towards the wall that helps the rival, by r or until the wall. The gain is the sum of `|v| * min(r, room)`. It bends only where r equals a room. Sort by room, use running sums to get the gain at every bend, take the first bend that covers the gap and solve one straight line. Rooms are whole, so rounding r up gives a legal photo with whole steps, and nothing smaller can work.

## Writing The Solution

Read the input, call `flip_radius`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k d log d) and the extra space is O(k d).

Common mistake: Checking only the class with the second highest score. A class far behind can have much larger weight differences and be easier to reach.

**Fix the budget, let each pixel do its own worst, then ask when the sum is enough.**
