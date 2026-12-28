## Problem

**Turn two words of each bill into numbers: a row of switches for the payment mode and one place for the basket size.**

```text
Input                     Output
1                         1 0 0 2
5 4 3                     0 0 0 0
upi cash card upi cash    0 0 1 1
card wallet upi cash      0 1 0 -1
small medium large
large small medium huge
```

Last year had three modes, so there are three switches. The bill with card and large turns on the first one, and large is third in the order, place 2.

## Understand The Problem

- Only the old bills decide how many switches there are.
- At most one switch is on in a row.
- The order of the sizes is given; the dictionary order of these words means nothing.

> **Note:** If modes were numbered card 0, cash 1, upi 2, a model could think that cash lies halfway between card and upi. Switches do not say such a thing.

## Coming Up With The Solution

### Example 1: a tea stall

Old modes: upi, cash, upi. The columns are cash and upi. The order is half, full. A new bill with upi and full gives 0 1 1. A new bill with card and half gives 0 0 0: no switch is on, and half has the place 0.

**Why this example?** The second bill shows that a row of zeros can be a right answer.

### Brute force

Keep a list of the modes, sort it, and compare word by word in loops. With 6,000 bills, 20 modes and 12 sizes that is about 192,000 comparisons.

### Optimal

Take the sorted different modes from the old bills. Stand the new modes up as a column and compare them with the row of known modes. The result is a whole table of true and false with one row a bill, and as 0 and 1 it is the switches. Sizes work the same way with `order`; the place is where the row is true. A row with nothing true needs care, so write -1 there.

## Writing The Solution

Read the input, call `switch_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m + n · (k + r)) for k different modes and the extra space is O(n · (k + r)).

Common mistake: Making the columns from the new bills. The model learnt that column 2 means upi, and tomorrow it may mean wallet.

**The old rows fix the columns, and the new rows only fill them.**
