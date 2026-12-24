## Problem

**Add, over all lane ends, the cans times the number of left lanes on the way there.**

```text
Input           Output
7               19
1 2 3 4 5 6 7
```

The house with 4 cans is reached by two left lanes, the houses with 5 and 6 cans by one each, and the house with 7 by none. So 8 + 5 + 6 = 19.

## Understand The Problem

- A number at a lane end is its cans, and `-1` means no lane.
- Every left lane on the way counts, not only the last one.
- Houses with a lane going on need no cans.

> **Note:** The charge depends on the whole way from the temple house.

## Coming Up With The Solution

### Example 1: a left lane that comes early

Take `9 2 -1 -1 5 7`. The temple house goes left to 2, 2 goes right to 5, and 5 goes left to the house with 7 cans. That way has two left lanes, so the porter gets 14. The numbers 9, 2 and 5 are not at lane ends.

**Why this example?** The way goes left, right, left, so both left lanes count although a right lane lies between them.

### Brute force

From each lane end climb back to the temple house and add its cans once for each left lane passed. In a deep village this is many times the number of houses, and the parents must be stored.

### Optimal

Walk down from the temple house and carry the number of left lanes taken so far. A left child gets that number plus 1, a right child gets the same number. At a lane end add cans times the number. Each house is visited once.

## Writing The Solution

Read the input, call `porterBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cans-charged-for-left-lanes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: resetting the count after a right lane, or charging only once per lane end.

**Carry path facts downward as arguments.**
