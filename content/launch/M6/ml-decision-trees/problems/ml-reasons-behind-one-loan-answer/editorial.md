## Problem

**For one row, give its answer and the narrowest range of every column that its own questions prove.**

```text
Input               Output
1                   0.600000
3 9                 20.000000 35.000000
0 35.00 1 2 0       -1000000.000000 1000000.000000
2 10.00 3 4 0       10.000000 1000000.000000
-1 0 -1 -1 0.10
-1 0 -1 -1 0.20
0 20.00 5 6 0
-1 0 -1 -1 0.90
0 50.00 7 8 0
-1 0 -1 -1 0.60
-1 0 -1 -1 0.30
28.00 41.00 12.50
```

Column 0 is asked three times: at most 35, above 20, at most 50. Together they say above 20 and at most 35. Column 2 has only a lower end.

## Understand The Problem

- Only the questions on this row's own way count.
- The upper end belongs to the range, the lower end does not.
- A column that was never asked keeps both open numbers.

> **Note:** This is why a small tree is called easy to explain: the whole path becomes one box, and the box is the reason.

## Coming Up With The Solution

### Example 1: a farm with little rain

The row is rain 30 and heat 38. The questions are: rain at most 60, yes; heat at most 35, no; rain at most 40, yes; rain at most 70, yes. The upper end of rain goes 60, 40 and stays 40. Heat gets the lower end 35. So rain is at most 40 and heat is above 35.

**Why this example?** The last question says less than the third one, and it must not make the range wide again.

### Brute force

Write down all questions, then read the whole list once for each column. With 200 columns and 10,000 questions these are two million steps for one row.

### Optimal

One walk is enough, because every question changes at most one end of one column. When the row goes left, the new upper end is the smaller of the old one and the limit. When it goes right, the new lower end is the larger of the old one and the limit. At the leaf both arrays are ready.

## Writing The Solution

Read the input, call `reasons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d + depth) and the extra space is O(d).

Common mistake: Writing the new limit over the old one. In a tree grown by a machine it often works, since later limits are always tighter there, but not in a tree changed by hand.

**Left can only push the ceiling down, right can only push the floor up.**
