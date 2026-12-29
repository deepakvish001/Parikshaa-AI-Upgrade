## Problem

**Say how much one bill brings in, for each branch and for the whole chain.**

```text
Input
1
{"days": [{"branch": "Sadar", "bills": 10, "paise": 200000}, {"branch": "Mall Road", "bills": 10, "paise": 300000}, {"branch": "Sadar", "bills": 10, "paise": 220000}, {"branch": "Mall Road", "bills": 10, "paise": 320000}]}

Output
{"branches": {"Mall Road": 31000, "Sadar": 21000}, "chain": 26000}
```

Every row has 10 bills and both branches have two rows, so everything weighs the same. A mean of means happens to be right here: 21000, 31000, and 26000 for the chain.

## Understand The Problem

- A row is not one bill: it stands for `bills` of them.
- A closed day brings no money and no bills, so it changes nothing.
- A group without bills has no average, which is not the same as 0.

> **Note:** Ask the customer for the two sums, not for ready averages: from sums every average can be made, from averages alone none.

## Coming Up With The Solution

### Example 1: a kiosk and a shop

The kiosk makes 2 bills with Rs 1,000 together, the shop 98 bills with Rs 9,000 together. Their averages are 500 and about 92, and the middle of these is 296. All money by all bills is 10,000 / 100 = 100.

**Why this example?** Most customers were in the shop, and a true average has to stay near them.

### Brute force

For the chain and for each branch, read all the rows again and add up money and bills. It is right, but it reads the rows once for each branch.

### Optimal

In one pass keep two sums for each branch. A branch is its money by its bills; the chain is the sum of all money by the sum of all bills. Rounding happens once for each figure, at the end.

## Writing The Solution

Read the input, call `average_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case and the extra space is O(b).

Common mistake: Weighing the rounded averages of the branches by their bills. It is nearly right, and the last paisa is wrong on some days.

**Averages do not add up; sums do.**
