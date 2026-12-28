## Problem

**From many boxes keep the surest one of each crowded group, kind by kind, in order of score.**

```text
Input                  Output
1                      3 0 2 4
5 0.30 50 10
0 0 10 10 0.9000 0
1 0 11 10 0.8000 0
1 0 11 10 0.7000 1
20 20 30 30 0.2000 0
0 5 10 15 0.6000 0
```

Box 1 covers nearly the same place as box 0 and is of the same kind, so it goes. Box 2 lies on the same place but is another kind, so both stay.

## Understand The Problem

- The floor drops scores below it, not equal to it.
- The overlap must be more than the limit to remove a box.
- `most` counts all kinds together, after the removing.

> **Note:** Whole numbers make the comparison exact: test 100 times shared against limit times covered, and no division is needed.

## Coming Up With The Solution

### Example 1: three boxes in a row

Boxes from 0 to 10, 4 to 14 and 8 to 18, all 10 high, scores 0.9, 0.8, 0.7, limit 40. The first stays. The second shares 60 of 140 with it, about 43 percent, and goes. The third shares 20 of 180 with the first, about 11 percent, and stays.

**Why this example?** The third box overlaps the second by 43 percent too, but the second was removed, so it has no say.

### Brute force

Compare each box with every kept one in a plain loop. With 5,000 boxes far apart that is 12.5 million pairs in Python, too slow.

### Optimal

Sort once by falling score. Keep the first waiting box, work out its overlap with all the waiting ones in one array step, and throw out the crowded ones of its kind. Whatever is first in line now has survived every kept box, so it is kept next. Stop at `most`.

## Writing The Solution

Read the input, call `kept_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + n * kept) and the extra space is O(n).

Common mistake: Cutting the list to `most` boxes before the removing. The best few may all be the same cow.

**Keep the surest, clear its crowd, and ask again.**
