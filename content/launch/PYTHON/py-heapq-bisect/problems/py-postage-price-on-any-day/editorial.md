## Problem

**How do you find the price in force on any day, while entries are added, removed and copied?**

```text
Input            Output
7                2
set 0 10 5       5
set 0 3 2        -1
ask 0 9          2
ask 0 10         no
ask 0 2
changes 0 3 10
drop 0 4
```

The days are `[3, 10]` with prices `[2, 5]`. Day 9 falls to the entry of day 3, day 10 gets 5, day 2 gets `-1`, and two entries lie from 3 to 10.

## Understand The Problem

- A price lasts until the next dated entry.
- `drop` needs the exact day, `price_on` does not.
- Three books exist, and a copy must be independent.

> **Note:** `-1` means no entry yet; `0` is a real price.

## Coming Up With The Solution

### Example 1: removing an entry

Set day 8 to 6, then day 1 to 4. The lists are `[1, 8]` and `[4, 6]`. Day 9 gives 6. Drop day 8: both lists lose position 1, and day 9 now gives 4.

**Why this example?** the older price comes back without any extra work.

### Brute force

Keep a dictionary and look at all its days for every question. With 25000 entries and 25000 questions that is over 600 million looks.

### Optimal

Keep `days` sorted and `prices` in step with it. To enter a price, `bisect_left` finds the place: if that day is there, overwrite its price, else insert into both lists. To ask, `bisect_right(days, day)` counts the entries not after `day`; the one before that position is in force, and position 0 means none. `changes` is the difference of `bisect_right` of `last` and `bisect_left` of `first`. `copy` must slice both lists, because assigning a list only gives it another name.

## Writing The Solution

Make one `PriceBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) for moving items, O(q log q) comparisons and the extra space is O(q).

Common mistake: copying the object but sharing its lists.

**Two parallel lists change together or not at all.**
