## Problem

**Order new transfers so that the rare bad ones come first, from columns full of giant numbers.**

```text
Input                          Output
1                              -0.380789 0.224969 -0.298336 0.184000 -0.035513 0.430901 -0.053330 0.632673 -0.032079 0.497815 -0.074119 0.281324
5 1 4 40 12 8 3
-517 -554 39.24 -224 0
-129 12.15 52.53 41.49 0
20.48 34.92 60.69 27.49 0
-317 -507 53.90 -291 0
28.26 45.23 4.52 -457 1
32.38 -346 44.43 45.88 0
-127726 -385 54.88 -5.86 0
16.01 -44415789 394 -46.70 0
-4361 -502 31118 36.50 0
-1262 -1622 57.25 24.69 0
9.76 -154 7.76 -201 1
-617 -503 261 -117 0
30.29 -69.77 7.85 -1932 1
-4642 -4433 55882 29.69 0
-74.97 -2686 6546 -69.04 0
-425 47.15 4866 21.12 1
-358 -95.04 242 -1221 0
44.35 -18.46 351 45.18 0
-23.47 -13.24 15.09 27.89 0
-332 -312 309 -12.18 0
34.68 -235 1112 -189 0
-315 -1411 12.87 -734 1
36.49 -302 299 -539 0
-101 -2687 605 -279 0
19.94 -6576 316 -256 0
2.22 -89.58 135 -278 0
25.97 -171 976 -420 0
-10222 -1182 1499 -10497 1
-21.02 -904 84.44 -641 0
-374 28.21 4430 -3036 1
-224 -7907 1967 -1087 0
18.60 -1936 331 34.68 0
-780 -111 417 -6.62 0
-779 -49.45 4.06 -447 1
30.06 -218 735 -35.15 0
-53.64 -1211 152 -76.11 0
-77.43 -742 157 1.68 0
-512 -184 60.63 46.54 0
-1497 -951 564 -97.01 0
-4.97 -7622 110 -1859 0
28.85 -260 65.86 41.85
21.62 -64.93 2311 -358
32.25 -21.63 170 48.90
-3790 -294 747 -949
-1014 -100 3401 43.55
-606 -57.90 1613 -1283
-7667 -132 78.96 -49.53
-160 36.01 2773 -4468
-2040 -1629 273 -722
-1607 -67.26 4.48 15.08
-6898 -2426 48.81 23.43
-330 -464 3.67 21.35
```

Of the 27 pairs of a bad and a fine new transfer, at least nine tenths are in the right order.

## Understand The Problem

- Only the order of the scores is judged, so they need not be chances.
- Bad ones are rare: calling everything fine would be right 95 times of 100 and useless here.
- A column may speak through its size, through both of its ends, or not at all.

> **Note:** The AUC does not change when bad rows are rarer, so no weighting of the classes is needed for a good order.

## Coming Up With The Solution

### Example 1: one column with a giant

Take the values 2, 3, 5, 8 and 90000. Their mean is about 18004 and four of the five look the same beside it. As centred ranks they are -0.4, -0.2, 0, 0.2 and 0.4, evenly spread. The squares 0.16, 0.04, 0, 0.04 and 0.16 are large at both ends, so a positive weight on the square calls 2 and 90000 suspicious and 5 harmless.

**Why this example?** It shows both jobs at once: ranks tame the giant and squares catch both ends.

### Brute force

Cut each column into eight parts of equal count and add up how much each part speaks for a bad row. This treats the columns apart from each other and reaches the bar too.

### Optimal

Sort every old column once. The rank of a value, old or new, is its place in that ladder; equal values take the middle of their places. Centre the ranks, add their squares as further features, scale everything and solve one small least-squares system with a penalty. Useless columns get small weights, and the fit uses all columns together.

## Writing The Solution

Read the input, call `suspicion`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) d log n + n d^2 + d^3) and the extra space is O((n + m) d).

Common mistake: Taking logs and stopping there. That tames the giants, but a straight weight still cannot say that both ends are bad.

**When sizes lie, trust places, and look at both ends.**
