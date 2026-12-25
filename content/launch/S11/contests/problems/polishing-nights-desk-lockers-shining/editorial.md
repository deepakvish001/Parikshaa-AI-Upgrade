## Problem

**For each inspector, find the first night when at least k lockers of his range shine.**

```text
Input   Output
6 3 3   1
2 3     -1
3 5     3
6 6
1 3 2
1 6 6
4 6 3
```

Lockers 2 and 3 first shine on night 1, lockers 4 and 5 on night 2 and locker 6 on night 3. Locker 1 never shines.

## Understand The Problem

- Polishing a shining locker changes nothing.
- Inspectors are independent of each other.
- The answer is a night number, or `-1`.

> **Note:** A locker that never shines can be given the night `m + 1`.

## Coming Up With The Solution

### Example 1: five lockers, two nights

Night 1 polishes 1 to 2 and night 2 polishes 2 to 5. The first nights are 1, 1, 2, 2, 2. An inspector of 1 to 5 who needs 3 signs on night 2, the third smallest value.

**Why this example?** It shows that the count of shining lockers is read from the sorted first nights.

### Brute force

Paint every range cell by cell and sort the range for each inspector. That is hundreds of millions of steps.

### Optimal

Only the first night of each locker matters. Keep for every locker a pointer to the next dull one, with path halving, so each locker is painted once. Then an inspector wants the k-th smallest first night in `a..b`. A wavelet tree answers it bit by bit: count how many of the range have a zero at this bit and go to that half or the other. A persistent segment tree or parallel binary search would also work.

## Writing The Solution

Read the input, call `firstNights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:polishing-nights-desk-lockers-run]]

The time complexity is O((n + m + q) log m) and the extra space is O(n log m).

Common mistake: letting a later night overwrite the first night.

**When things only switch on once, turn time into one number per item.**
