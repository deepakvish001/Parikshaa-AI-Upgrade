## Problem

**Repair the program so that every price is judged by the fences of its own item.**

```text
Input     Output
1         17.000000 592.500000
5 2 1.5   25.000000 612.500000
20 600    0 0
22 610    0 0
21 590    0 1
90 605    1 0
20 600    0 0
```

Salt gets the fences 17 and 25, so 90 stands out; ghee gets 592.5 and 612.5, so 590 stands out.

## Understand The Problem

- `low` and `high` hold one number for each column.
- `k` says how many widths of the middle half a price may go outside.
- A price on the fence is fine.

> **Note:** Quartiles hardly move when one price is wild, which is why this rule is safer than one built on the mean.

## Coming Up With The Solution

### Example 1: a spice corner

Prices 30, 32, 34, 36, 70 and k = 1. The quartiles are 32 and 36, the width is 4. The fences are 28 and 40, so only 70 is odd.

**Why this example?** One wild price changes neither quartile here, so it cannot hide itself.

### Brute force

Pull out one column at a time, sort it, use the formula and compare each price in a loop. It is right, but it is long to write for 100 items.

### Optimal

The broken program gave the whole table to `np.percentile` with no axis. Cheap and costly items were mixed, the middle half ran from about 21 to 600, and nothing fell outside. With `axis=0` the answer has one entry for each column, and a table compared with a row of `c` fences lines up by itself. The second fault is the comparison: with one single price the width is 0, both fences equal that price, and `<=` calls everybody odd. Use `<` and `>`.

## Writing The Solution

Read the input, call `odd_prices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · n log n) and the extra space is O(n · c).

Common mistake: Trusting a program because it runs. Without an axis NumPy does not complain; it only answers another question.

**Say which axis you mean, then test a column whose values are all equal.**
