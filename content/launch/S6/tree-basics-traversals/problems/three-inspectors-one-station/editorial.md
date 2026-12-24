## Problem

**Find the place of station `x` in the lists written before, between and after its two sides.**

```text
Input            Output
5                2 2 3
10 20 30 40 50
20
```

Anil writes 20 second, Bina writes it second, and Charu writes it third, so the answer is 2 2 3.

## Understand The Problem

- Each number is a station, and `-1` means no line there.
- All numbers are different, so `x` appears once in each list.
- The last line of the input is `x`.

> **Note:** The three lists hold the same stations, only in different orders.

## Coming Up With The Solution

### Example 1: a junction with one long side

Take `3 7 -1 5` and `x = 7`. Anil writes 3 7 5, Bina writes 5 7 3, and Charu writes 5 7 3. So station 7 is second in all three.

**Why this example?** It shows that two inspectors can agree when a side is missing.

### Brute force

Do three separate walks, one for each inspector, and search each list. It is O(n), but the same code is written three times.

### Optimal

The walk is the same for all three: left side before right side. Only the moment of writing differs. So one recursive function fills all three lists: write in Anil's list before the calls, in Bina's between them, and in Charu's after them. Then find `x` in each list and add 1 for the place.

## Writing The Solution

Read the input, call `placeInRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-inspectors-one-station-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: printing positions counted from 0, or mixing up which list is written between and which after.

**One walk, three moments, three orders.**
