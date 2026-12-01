Sort the values, and 2 things become easy: equal values sit together, and consecutive values sit next to each other. The longest run is then 1 scan: after `sort` and `unique`, extend a block while `b[j + 1] == b[j] + 1`.

The program in this section solves the Jhansi berths this way. The blocks come out in increasing order: 5..8, 22..26, 40..41 and 60..60. The longest is still 5.

**The trap: repeats.** Without `unique`, the sorted list has `22 23 24 24 25 26`. The repeated 24 breaks the +1 check, and the program says 3 instead of 5. Skip equal neighbours first, or treat them as "no change" in the scan.

| | hash set | sort |
|---|---|---|
| time | O(n) on average | O(n log n), always |
| extra memory | a set, several times the array (boxed objects in Java) | none (in place) |
| order of the answer | none | increasing, for free |
| bad inputs | crafted keys can make a hash slow | none |
| values arrive 1 by 1, with questions in between | fine | you must keep re-sorting |

**Choose sorting** when the answer must be printed in order, when all data is read once before any question, or when memory is tight. Java's `HashSet<Integer>` boxes every value, so sorting an `int[]` is often faster for the same task.

**Choose hashing** when inserts and questions come mixed, when you ask about neighbours of pairs like (r, c + 1), or when a window slides over the data.

For n = 2·10^5, n log n is about 3.5·10^6 steps, so both plans are fast. When both fit, choose the one that is simpler to get right.

> **Note:** Sorting also gives "the next bigger value" for free. A hash set cannot answer that without trying x + 1, x + 2, and so on.
