## Problem

**Mark new cans from noisy old marks when the rule is not straight and the day is too big for all pairs.**

```text
Input           Output
1 60            1 1 1 1 1 0 1 0 1 1
5 1 40 10
993 832 255 0
548 463 695 1
342 660 386 1
697 7 113 0
32 675 943 0
299 449 793 1
648 764 29 0
167 12 60 1
788 736 792 1
549 945 931 0
932 911 977 0
484 970 777 0
989 495 518 0
10 434 539 0
474 512 848 0
808 306 531 1
685 327 528 1
863 408 894 0
905 469 484 1
540 322 307 1
443 202 352 1
252 779 549 1
885 178 298 0
737 669 156 1
77 506 753 0
578 593 437 1
381 639 687 0
686 973 400 0
639 317 401 1
974 329 457 0
592 478 124 1
391 947 807 0
390 561 824 1
33 324 927 0
451 599 728 1
552 348 909 1
485 503 838 1
770 185 804 0
882 938 724 1
530 727 830 1
769 477 134
821 538 417
488 54 458
405 551 45
295 77 194
145 65 845
200 760 440
224 807 839
230 669 481
544 168 382
```

The bar is 60 for 10 new cans, so 6 right marks are enough; the printed marks reach that.

## Understand The Problem

- The old marks hold about 15 percent mistakes, the new ones are judged by the truth.
- Only the readings of a can matter, and near readings nearly always share a mark.
- The score is taken over the whole file, not for each case.

> **Note:** Copying the single nearest old can also copies its mistake, so it can never do much better than 85 percent. A vote of many near cans washes the mistakes out.

## Coming Up With The Solution

### Example 1: one meter and two boxes

Eight old cans have readings 1, 2, 3, 4, 50, 300, 600, 900 with marks 1, 1, 0, 1, 0, 0, 0, 1. Two boxes with four cans each: the first votes 3 to 1 for mark 1, the second 3 to 1 for mark 0. A new can with reading 40 has four old cans below it, so it falls into the second box and gets 0. Cutting at the reading 500 would give it a box with 3 votes each.

**Why this example?** It shows why the cuts should follow the cans and not the scale.

### Brute force

For each new can measure all old cans and let the 25 nearest vote. That is accurate, but a full day has 1.3 billion pairs.

### Optimal

Replace each reading by its rank among the old cans, so crowded parts of a scale are spread out. Cut the ranks into 24 parts a meter and add +1 or -1 to the can's box. Then spread the votes to neighbouring boxes, wider when old cans are few. The sign of a box is the mark of every new can in it. All steps are array operations, so a full day takes a fraction of a second. Random waves with a ridge fit reach the bar as well.

## Writing The Solution

Read the input, call `mark_cans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log n + b^3) and the extra space is O(n + m + b^3).

Common mistake: Using boxes of equal width. When most readings are small, a few boxes hold nearly all cans and mix both marks.

**When the pairs are too many, let the rows meet in boxes instead.**
