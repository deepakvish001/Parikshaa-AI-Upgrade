## Problem

**Pick the most pots so that heights rise, with one allowed break.**

```text
Input         Output
6             6
4 6 9 2 5 7
```

The only fall is from 9 to 2, so all six pots can be picked.

## Understand The Problem

- The picked pots keep their order.
- Equal heights count as not rising.
- At most one step in the whole photo may fail to rise.

> **Note:** The answer is not the longest rising line plus one.

## Coming Up With The Solution

### Example 1: one break in the middle

Take 3, 7, 1, 4. The rising part 3, 7 has 2 pots. Using the break from 7 to 1, we add 1 and 4: all four pots.

**Why this example?** The break is what joins two good parts.

### Brute force

Try every group of pots and count the failing steps. With 2000 pots that is 2^2000 groups.

### Optimal

For each pot i keep `clean[i]`, the best length ending there with no break, and `used[i]`, with at most one. Look at each earlier pot j. If it is shorter, both lengths can simply go on: clean from clean, used from used. If it is not shorter, this step is the break, so only `used[i]` can grow, and only from `clean[j]`. The answer is the largest value. Two loops take about two million steps.

## Writing The Solution

Read the input, call `mostPots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pottery-drying-line-one-slip-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: using the break twice by growing `used` from `used` on a fall.

**One exception means one extra layer of state.**
