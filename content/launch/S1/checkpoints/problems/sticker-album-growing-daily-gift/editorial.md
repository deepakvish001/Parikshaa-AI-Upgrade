## Problem

**Find the first day when the sticker count reaches the need of the album.**

```text
Input   Output
10 24   5
```

Aman starts with 10. After day 1 he has 11, then 13, 16, 20 and on day 5 he has 25. The need is 24, so day 5 is the first good day.

## Understand The Problem

- `have` is what he owns before the gifts start.
- `need` is the number the album takes.
- The gift on day `d` is `d` stickers.

> **Note:** The answer can be 0, when no day is needed at all.

## Coming Up With The Solution

### Example 1: a small album

Take `have = 4` and `need = 13`. Day 1 gives 1, so 5. Day 2 gives 2, so 7. Day 3 gives 3, so 10. Day 4 gives 4, so 14. Now 14 is at least 13, and the answer is 4.

**Why this example?** The total jumps past the target without hitting it exactly, so the loop condition matters.

### Brute force

For each possible day, add all the gifts again from the start. It gives the right answer but repeats the same additions many times.

### Optimal

Keep one running total, which starts at `have`, and a day counter that starts at 0. While the total is smaller than `need`, raise the day by one and add the day number to the total. When the loop ends, the day counter is the answer. If he has enough at the start, the loop never runs and prints 0.

## Writing The Solution

Read the input, call `daysNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sticker-album-growing-daily-gi-run]]

The time complexity is O(d), d is the answer and the extra space is O(1).

Common mistake: using `<=` in the loop, which asks for one sticker more than needed. Forgetting to add the stickers he already has is another slip.

**Carry one total and stop the moment it is enough.**
