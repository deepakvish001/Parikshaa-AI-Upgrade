## Problem

**Average each window over its real squares, then share each window's number of `g` equally among the same squares.**

```text
Input         Output
1             4.000000 3.000000
1 2 3         6.500000 7.000000
2 3 1 2 1 1   9.000000 11.000000
6 2 4         3.000000 4.000000 1.000000
8 10 12       5.000000 9.000000 4.000000
2 4
8 -4
6 10
```

The first window sees two real squares: average 4, and its number 2 becomes a share of 1 each. The windows in the middle divide by 4.

## Understand The Problem

- `out` holds one average for each window and channel.
- `dx` has the shape of the map, without the border.
- A square seen by several windows adds up their shares.

> **Note:** The sum of `dx` equals the sum of `g`: a window gives away exactly its own number. Dividing by the full window size breaks this at the border.

## Coming Up With The Solution

### Example 1: a strip of three squares

The strip is 2, 4, 9 with one empty square at each side and a window of 3 moving by 2. The windows see 2, 4 and then 4, 9, so the averages are 3 and 6.5. With g = 10 and 4 the shares are 5 and 2. The squares get 5, 7, 2.

**Why this example?** Both windows touch the border, so a fixed divisor of 3 would be wrong everywhere.

### Brute force

For each window list its real squares, average them and add the share to each. With 25,000 squares and a window of 40 by 39 that is tens of millions of steps in plain Python.

### Optimal

The count belongs to the place of the window, not to the values. Put the border on a map of ones and take window sums of it: that gives every count. For one place inside the window, all windows are read or paid in one array step, and no two of them meet there. Divide `g` by the counts, pay the shares into a bordered map and cut the border off.

## Writing The Solution

Read the input, call `share_blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C · Ho · Wo · kh · kw) and the extra space is O(C · (H + 2ph) · (W + 2pw)).

Common mistake: Using the count on the way forward but the full window size on the way back.

**What a window divided by on the way forward, it divides by on the way back.**
