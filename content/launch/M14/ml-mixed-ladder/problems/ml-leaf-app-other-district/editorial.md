## Problem

**Learn how common each illness is in the new district from the app's chances alone, then choose the cheapest spray for each leaf.**

```text
Input       Output
1           0.700000 0.300000
3 2 2 1     0 1 1
0.50 0.50   3.565657
0 10
2 0
0.9 0.1
0.6 0.4
0.6 0.4
```

The mean chances give the rates 0.7 and 0.3; with them the first leaf is safer with spray 0 and the other two with spray 1.

## Understand The Problem

- The app's chances contain the home rates; they are right only at home.
- Each round corrects the app's own table, not the last corrected one.
- The spray is chosen by expected loss, not by the likeliest illness.

> **Note:** This works only if one illness looks the same in both districts. If the leaves themselves look different, no change of rates can repair the app.

## Coming Up With The Solution

### Example 1: one doubtful leaf

Home rates 0.2 and 0.8, the app says 0.4 and 0.6, the new rates are 0.5 and 0.5. Dividing gives 2 and 0.75. Multiplying by 0.5 gives 1 and 0.375. Their sum is 1.375, so the chances are 0.727 and 0.273.

**Why this example?** The likelier illness changes, although the photo and the app stayed the same.

### Brute force

Do each round leaf by leaf. With 60,000 table entries and 200 rounds that is 12 million small steps, slow in plain Python.

### Optimal

The chance is proportional to the rate times how well the photo fits the illness. Divide the old rates out once and keep that table of fits. A round multiplies its columns by the present guess, divides each row by its sum and averages the columns. At the end one matrix product with the losses gives every expected loss.

## Writing The Solution

Read the input, call `move_app`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · n · k + n · q · k) and the extra space is O(n · k).

Common mistake: Leaving out the division by the old rates. Then an illness that was common at home gets its bonus twice.

**Take the old rates out, put the new ones in, and let the leaves tell you what the new ones are.**
