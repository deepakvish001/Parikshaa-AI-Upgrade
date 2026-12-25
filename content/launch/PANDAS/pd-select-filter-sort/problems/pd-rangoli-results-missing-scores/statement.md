A colony holds a rangoli contest at its festival. The table `entries` has the columns `eid` (entry number), `score` (missing if the judge has not marked the entry yet) and `minutes` (time taken to finish).

The notice board lists the entries like this:
1. entries with a missing score come **first**, so that the judge sees them,
2. then the higher `score` comes first,
3. with equal score (or both missing), fewer `minutes` come first,
4. if still equal, the smaller `eid` comes first.

**Write the function `board_order(entries)`.** Return the table with its rows in this order. Do not change the missing scores.

The program reads many test cases, calls your function once for each and prints `eid:score` for every row.
