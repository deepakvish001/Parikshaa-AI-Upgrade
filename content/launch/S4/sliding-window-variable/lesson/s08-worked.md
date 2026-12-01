Worked example 5 reads its tests from the input. It is the hardest common pattern: the shortest window that holds a whole list of needed items.

A canteen in Chennai has its counters in a line, one letter each: D dal, R roti, S sabzi, C curd, P papad. A thali needs some letters, with repeats: `RRD` needs 2 rotis and 1 dal. Find the shortest run of counters in a row that has all of them.

The state is 1 table and 1 number:

- `want[c]` starts as the count of c in the need. When c comes in, `want[c]--`. When c goes out, `want[c]++`.
- `missing` is how many needed letters the window still lacks. It starts at the length of the need.

When c comes in and `want[c]` was above 0, that copy was needed: `missing--`. When c goes out and `want[c]` becomes above 0, a needed copy left: `missing++`. The window is good when `missing == 0`, and we shrink while it is good.

| test | need | answer | what it checks |
|---|---|---|---|
| 1 | `DRS` | counters 6-8 `RDS` | a later, shorter window wins |
| 2 | `RRD` | counters 5-7 `RRD` | repeats in the need |
| 3 | `DK` | none | a letter that is not there |
| 4 | `SRD` | counters 1-3 `DRS` | the whole line |
| 5 | `R` | counters 3-3 `R` | a need of 1 letter |

In test 1, the window first holds all 3 letters at counters 1 to 5. Shrinking drops the P and gives `SDCR`. Dropping the S would lose a needed letter, so the shrink stops. Later, `RDS` at counters 6 to 8 is shorter and wins.

> **Note:** `missing` changes only when a count crosses 0, just like `kinds` in the last chapter.
