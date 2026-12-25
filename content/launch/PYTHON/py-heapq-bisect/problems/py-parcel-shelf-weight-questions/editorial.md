## Problem

**How can weights be added, removed and counted by range quickly?**

```text
Input             Output
6                 3
0 put 50          1
0 put 20          no
0 put 50
0 between 20 50
0 lighter 50
0 take 30
```

The shelf holds 20, 50, 50. All three are from 20 to 50, only 20 is below 50, and 30 is not there.

## Understand The Problem

- Equal weights are separate parcels, and `take` removes one.
- Both ends of `between` count, but `lighter` excludes `w` itself.
- Each room has its own object.

> **Note:** `bisect` gives a position even when the value is missing.

## Coming Up With The Solution

### Example 1: copies and a missing value

Put 8, 3, 8. The list is `[3, 8, 8]`. `bisect_left(a, 8)` is 1 and `bisect_right(a, 8)` is 3, so two parcels weigh 8. `take(5)` finds position 1, but the value there is 8, not 5, so nothing is removed.

**Why this example?** it shows the two ends and why the check in `take` is needed.

### Brute force

Keep any order and test every parcel for each question. With 30000 parcels and 30000 questions that is 900 million tests.

### Optimal

Keep one sorted list. `bisect.insort` finds the place by halving and inserts there; moving the later items is a fast memory copy. In a sorted list the parcels of a range are one block. It begins at `bisect_left(a, low)` and ends before `bisect_right(a, high)`, so the difference is the count. `bisect_left(a, w)` alone is the number of lighter parcels. For `take`, look at that position and delete only if the value is really `w`.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) for moving items, O(q log q) comparisons and the extra space is O(q).

Common mistake: using `bisect_left` for both ends, which loses the parcels of weight `high`.

**Left stops before the equals, right steps past them.**
