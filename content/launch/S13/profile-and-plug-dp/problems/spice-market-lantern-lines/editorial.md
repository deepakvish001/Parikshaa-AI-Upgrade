## Problem

**Hang lanterns so that each stall is lit from its row or its column, at the smallest total cost.**

```text
Input   Output
2 3     7
5 0 4
3 2 9
```

The lantern of price 3 lights four of the five stalls. The last one is above the 9, and its own lantern of price 4 is cheaper. So 3 + 4 = 7.

## Understand The Problem

- Light runs along the row and the column until sacks or the end.
- A lantern does not stop light.
- With no stall the cost is `0`.

> **Note:** The light of a stall can come from cells that you have not filled yet. This is the hard part.

## Coming Up With The Solution

### Example 1: one row with a cheap end

Take one row with prices 6, 5, 2. At the first stall we hang nothing and promise a lantern in this row. The second stall is fine, because the promise will light it too. At the third stall we hang the lantern for 2, and the promise is kept. The total is 2.

**Why this example?** It shows a promise that opens, helps another stall, and closes.

### Brute force

Try each set of stalls. With 200 stalls there are 2^200 sets.

### Optimal

Go cell by cell. A column needs one of three states: nothing above, a lantern above, or an open promise. The current row has the same three. At a stall, hang a lantern: both lines become lit. Or hang nothing: if both lines have nothing, open a promise in one of them. At sacks both lines must have no open promise, and they start again. Check the same at the end of a row and of the ground.

## Writing The Solution

Read the input, call `lanternCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-market-lantern-lines-run]]

The time complexity is O(n · m · 3^m) and the extra space is O(3^m).

Common mistake: letting a dark stall wait only for its column. Its row can also bring light later.

**When help may come later from two sides, decide the side now and store a promise.**
