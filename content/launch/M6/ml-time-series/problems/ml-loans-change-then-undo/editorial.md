## Problem

**Take the rhythm and the growth out of the loans, then turn guesses about what is left back into loans.**

```text
Input            Output
1                1 2.000000
5 3 4            37.000000 19.000000 31.000000 45.000000
10 20 30 14 26
1 -2 0 3
```

The last gap is 6, so the coming gaps are 7, 5, 5 and 8. Day 8 lies four days ahead, and one season before it is day 5, a coming day with the value 37.

## Understand The Problem

- A series of `n` days has `n - season` gaps and `n - season - 1` changes.
- The gap looks one season back; the change looks one day back.
- Coming values may have decimals and may be negative.

> **Note:** Nothing is lost on the way as long as you keep the last season and the last gap. They are what the differences forgot.

## Coming Up With The Solution

### Example 1: a hostel library

Season 2, loans 4, 10, 5, 13, coming changes 1 and 0 and 0. The gaps are 1 and 3, so one change of 2. The coming gaps are 4, 4 and 4. The new days are 5 + 4 = 9, 13 + 4 = 17 and 9 + 4 = 13.

**Why this example?** The third new day stands on the first one, which is where most programs slip.

### Brute force

Write each change as four terms and solve it for the newest one. Copying the series for every new day costs about `h` times `n` steps.

### Optimal

Subtract the series from itself moved by one season to get the gaps, then the gaps from themselves moved by one day. To go back, start at the last gap and add the coming changes one after another; this gives every coming gap. Then fill one long array from left to right: each new day is its gap plus the value one season earlier, known or new.

## Writing The Solution

Read the input, call `change_and_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + h) and the extra space is O(n + h).

Common mistake: Adding every gap to the last known season. Up to one season ahead it looks right; after that all the growth in between is missing.

**Undo the last step first, and let new days stand on new days.**
