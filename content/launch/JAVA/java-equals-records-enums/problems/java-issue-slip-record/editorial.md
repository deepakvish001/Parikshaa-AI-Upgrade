## Problem

**Which record holds a slip, computes its fine, and lets a `HashSet` find copies?**

```text
Input           Output
3               Ravi Gita 18
Ravi Gita 20    Asha Atlas 0
Asha Atlas 14   copy
Ravi Gita 20    18
```

The first slip is 6 days late and costs 18 rupees. The second is exactly on day 14 and costs 0. The third repeats the first in all three values, so it prints `copy`. The total is 18.

## Understand The Problem

- Day 14 is still free; day 15 is the first paid day.
- A copy matches in member, book and days, all three.

> **Note:** the reading methods of a record are `member()` and `book()`, without `get`.

## Coming Up With The Solution

### Example 1: two loans of one book

Enter `Ira Atlas 17`: the set takes it and the fine is three late days, 9 rupees. Enter `Ira Atlas 19`: the days differ, so the record is not equal, and it costs 15 rupees. Enter `Ira Atlas 17` again: all three values match the first slip, the set refuses it, and `copy` is printed. The total is 24.

**Why this example?** it shows that every component takes part in equality.

### Brute force

Keep all slips in a list and compare each new one with them field by field. For 10000 slips this is about 50 million comparisons, and you must write every comparison yourself.

### Optimal

Write `record Slip(String member, String book, int days)`. Java makes the constructor, three `private final` fields, the methods `member()`, `book()` and `days()`, and `equals`, `hashCode` and `toString` that use all components. Inside the braces add only `int fine()`, which returns `Math.max(0, days - 14) * 3`. The `HashSet` in the program then recognises copies with no more code. The largest total fits in the `long` the program uses.

## Writing The Solution

Make one `Slip`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: overriding `equals` in the record to compare only member and book. A later loan of the same book is then thrown away as a copy.

**Use a record for plain data; it already knows what equal means.**
