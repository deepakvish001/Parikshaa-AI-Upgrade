## Problem

**For every round, count the old rows and the later rows and compare their average use.**

```text
Input              Output
2                  2 4
6 4 0 1 2          2 1
4 1 2 6 3 5        2.000000 8.750000
12 10 14 20 9 16   0 2 2
3 1 2 0 1          2 0 1
1 1 3              0.000000 0.000000 4.000000
5 7 10
```

Round 0 starts on day 4 with one gap day, so only days 1 and 2 teach: 14 minus 12 is 2. In round 1 the older days 3 and 4 have joined them.

## Understand The Problem

- The days decide the side, never the place of a row in the list.
- The gap ends just before the first test day, and the window ends just before the gap.
- A round may have nobody on one side. Its counts are still printed.

> **Note:** A large drift means that the use is moving with time. A test on mixed rows would hide that.

## Coming Up With The Solution

### Example 1: a week of readings

Days 1 to 6 show 10, 20, 30, 40, 50, 60. Take `first` 5, `window` 2, `gap` 1, `horizon` 2. The test days are 5 and 6, average 55. The gap is day 4. The train days are 2 and 3, average 25. The drift is 30.

**Why this example?** It uses the gap and the window together, where the borders are easy to mix up.

### Brute force

For every round look at every row. With 40,000 rows and 20,000 rounds that is 800 million looks, too slow.

### Optimal

Sort the rows by day. Now each side of each round is one block of the sorted list. A left binary search gives the first place with a day not below a border, and all four borders are of this kind, because every range includes its start and leaves out its end. The count is the difference of two places. With a running sum that starts with 0, the total is the difference of two sums. Whole arrays of borders go through one search, so there is no loop over the rounds.

## Writing The Solution

Read the input, call `future_rounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + rounds) log n) and the extra space is O(n + rounds).

Common mistake: Taking the last rows of the list as the future. The slips came in any order, so sort first.

**A border on the time line is one place in the sorted list, and two places make a block.**
