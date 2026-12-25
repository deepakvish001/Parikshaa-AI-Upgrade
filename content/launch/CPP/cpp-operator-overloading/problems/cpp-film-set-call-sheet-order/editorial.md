## Problem

**Which order on `Shot` lets a sheet stay sorted and free of repeats?**

```text
Input                   Output
4                       yes
add 5 3 2026 10 chase   yes
add 5 3 2026 40 song    no
add 5 3 2026 10 chase   5 3 2026 40 song
first                   2
                        5 3 2026 40 song
                        5 3 2026 10 chase
```

The two different shots are on the same date, so the crew decides: `40` before `10`. The repeated `add` answers `no`, and `first` shows the song.

## Understand The Problem

- `add` and `cancel` find a shot by all five fields, through the order alone.
- The date is written day first but compared year first.
- A bigger crew counts as "less" in this order.

> **Note:** `operator<` must never say that `a < a`, and if `a < b` then `b < a` must be false.

## Coming Up With The Solution

### Example 1: three shots, two dates

Add `2 1 2026 3 b`, `1 1 2026 3 c` and `2 1 2026 9 a`. The second has the earlier date, so it is first. The other two share a date, and crew `9` beats crew `3`. The sheet reads `c`, `a`, `b`.

**Why this example?** each key was looked at only when the keys before it tied.

### Brute force

Store a vector, look through it for repeats and sort it after each addition. With `20000` additions that is hundreds of millions of comparisons.

### Optimal

Write one comparison that goes through year, month, day, crew, title. `std::tie` compares such a list in order; to make a bigger crew come first, swap the two crew values between the sides. A `set<Shot>` then does the rest: `insert` reports whether the shot was new, `erase` returns how many it removed, and `begin` is the first in order.

## Writing The Solution

Make one `CallSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: leaving the title out, so the set silently refuses a second shot with the same date and crew.

**For a set, the fields you do not compare do not exist.**
