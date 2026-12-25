## Problem

**In a stretch of days, which is the earliest coldest day and the latest hottest day?**

```text
Input            Output
5 2              2 24 5 38
31 24 38 24 38   4 24 3 38
1 5
3 4
```

Days 2 and 4 both have 24, so the earlier one, day 2, is the coldest. Days 3 and 5 both have 38, so the later one, day 5, is the hottest.

## Understand The Problem

- The stretch is `l` to `r`, both included, counted from 1.
- The answer is a day number of the whole record.
- The two tie rules point in opposite directions.

> **Note:** an iterator tells you where the item is, not only what it is.

## Coming Up With The Solution

### Example 1: a week with repeated weather

Take 12, 8, 15, 8, 15, 10 and the stretch from day 2 to day 6. The range starts at `begin() + 1` and ends at `begin() + 6`. The smallest value 8 is at days 2 and 4, so day 2. The largest value 15 is at days 3 and 5, so day 5.

**Why this example?** both ends have a tie, and the two are broken differently.

### Brute force

Copy the stretch as pairs of temperature and day, and sort the pairs. The first pair is the earliest coldest day and the last pair is the latest hottest day. That is a sort for every question.

### Optimal

`minmax_element(first, last)` scans a range once and returns a pair of iterators. The standard says the first is the first smallest item and the second is the last largest item, which is exactly the two tie rules. The end of a range is one past its last item, so it is `begin() + r`. Subtract `temps.begin()`, not the start of the stretch, and add 1 to get the day number.

## Writing The Solution

Read the input, call `report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: calling `min_element` and `max_element` and expecting the latest hottest day; `max_element` stops at the first of the equals.

**Know which of the equal items an algorithm hands back.**
