**Write a class `Ranges` that keeps electricity meter numbers in partitions by range, splits a partition that is too full, and finds the partition of any number.**

Each partition has a `start`. It covers all numbers from its `start` up to just before the `start` of the next partition to the right; the last one has no upper end. In the beginning there is one partition, number 1, with `start` 0 and no meters.

The program makes one `Ranges(limit)` and calls three methods.

- `add(meter)` stores the meter in the partition that covers it. A meter that is already stored changes nothing. A partition may hold `limit` meters. When it now holds `limit + 1`, it splits at once:
  - Sort its meters. The `(limit + 1) // 2` smallest stay, and that partition keeps its number and its `start`.
  - All others go to a new partition just to the right of it. So when `limit + 1` is odd, the middle meter goes to the new one. The `start` of the new partition is its smallest meter, and its number is the next free one: 2, then 3 and so on.

  Return `None` when nothing was split, else a tuple `(old, new, start)`: the number that was split, the new number and the new `start`.
- `find(meter)` returns the number of the partition that covers this meter, whether the meter is stored or not.
- `scan(low, high)`, with `low <= high`, returns the numbers of all partitions that cover at least one number from `low` to `high`, both included, from left to right. Partitions without meters there count too.

**In Java, C++ and JavaScript.**

- Java and C++: `add` returns a `Split`, where `from`, `to` and `start` stand for the tuple `(old, new, start)`. When nothing was split, return `null` (Java) or `nullopt` (C++).
- JavaScript: `add` returns an array `[old, new, start]`, or `null` when nothing was split.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
