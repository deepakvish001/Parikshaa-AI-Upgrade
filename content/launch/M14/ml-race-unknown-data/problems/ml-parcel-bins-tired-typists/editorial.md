## Problem

**Name the right bin of new parcels although a third of the typed training bins is wrong, unevenly.**

```text
Input         Output
1             0 2 1 2 1 0 2 0 1 0
5 0 30 10 2
818 503 2
1364 688 2
1189 96 1
1266 234 1
830 472 2
866 521 0
1360 622 0
1357 661 0
1269 140 1
1222 124 1
1353 610 0
1465 520 0
1276 83 1
866 602 0
809 436 0
1391 631 0
1245 216 0
1344 621 0
1398 648 0
1239 155 1
1422 612 0
900 528 0
1309 184 1
1276 213 2
1225 94 1
872 455 0
799 492 2
862 534 2
1324 693 1
829 484 0
1242 714
776 462
1205 155
838 580
1138 166
1400 635
802 377
1370 567
1335 159
1364 589
```

The three heaps are far apart, so every new parcel falls clearly into one of them, and the names come from the best match with the typed bins.

## Understand The Problem

- The measurements are clean; only the typed bins are dirty.
- All cases of a file are scored together, against the right bins.
- The two first numbers of a ticket mean nothing for the model.

> **Note:** A higher score on the typed bins is a bad sign here. A model that agrees with them fully has learned the typists' mistakes.

## Coming Up With The Solution

### Example 1: a small shop's shelf

Heap A holds 10 items, 9 typed A. Heap B holds 10, 8 typed B. Heap C holds 10, 4 typed C and 6 typed B. By majority, heap C would be called B, and B would own two heaps. Three different names agree with 9 + 8 + 4 = 21 labels, more than any other naming.

**Why this example?** It shows that the right name of a heap need not be its most common label.

### Brute force

Give each parcel fully to one heap, measure the averages and the shared spread, repeat until nothing moves, then try all six namings. It is a little less exact where heaps overlap.

### Optimal

Think of how the data came to be: a parcel comes from a heap, then its bin is typed through a table of mistakes. Start with the typed bins, then repeat two steps. First, the chance of each heap for each parcel from its place and its typed bin. Second, the averages, the shared spread and the table from these chances. The table learns that one bin is mostly typed wrongly, and its parcels stop pulling the borders.

## Writing The Solution

Read the input, call `sort_parcels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r n d^2) and the extra space is O(n d).

Common mistake: Smoothing the labels harder. It cures mistakes that are rare in every place, not a bin where the wrong label is the usual one.

**When labels lie, let the features find the groups and the labels only name them.**
