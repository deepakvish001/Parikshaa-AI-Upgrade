## Problem

**Settle a tape in which pages may be changed in place, and stop at the first push that would read changed numbers.**

```text
Input         Output
2             stale 2 1
2 5           2.000000 0.000000
leaf 2 3      2.000000 3.000000
leaf 1 -1
mul 0 1
nudge 1 0.5
add 2 0
2 5
leaf 2 3
leaf 1 -1
mul 0 1
nudge 2 0.5
add 2 0
```

The `mul` in case 1 noted sheet 1 with stamp 0, and before its push the stamp is 1. In case 2 the changed sheet 2 is noted by nobody.

## Understand The Problem

- A nudge is not a sheet, so it does not take a number.
- A change before an operation is fine: the operation notes the new stamp.
- Sheets the last one is not made from are neither pushed nor checked.

> **Note:** The stop is a gift. Without stamps the program prints slopes that look normal, and the model simply learns badly.

## Coming Up With The Solution

### Example 1: glaze price in a pottery class

Sheet 0 is 4, sheet 1 is 5. Sheet 2 is `mul 0 1` = 20 and notes the stamps 0 and 0. Now sheet 0 is nudged by 1, stamp 1. Sheet 3 is `mul 2 0` = 100 and notes 0 for sheet 2 and 1 for sheet 0. On the way back sheet 3 finds both stamps right: sheet 2 gets 5, sheet 0 gets 20. Sheet 2 finds stamp 1 where it noted 0: the answer is `stale 2 0`.

**Why this example?** The same changed page is fine for one operation and stale for another, so one mark per page is not enough.

### Brute force

Remember on which line each nudge came and search that list before each push. That works, but the search grows with the number of nudges, and going cell by cell in Python takes many seconds for 10 million cells.

### Optimal

Keep one counter for each sheet. When an operation runs, store pairs of sheet and counter for exactly the pages its push reads. Walk back from the last sheet, skip those without a slope, compare the pairs, then push with whole arrays. A comparison costs one step, whatever the size of the page.

## Writing The Solution

Read the input, call `settle_or_stop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m) and the extra space is O(n * m).

Common mistake: Letting `tanh` note its input. Its slope is worked out from the result, so the input may change and the result may not.

**Note what you will read again, and look at the stamp before you read it.**
