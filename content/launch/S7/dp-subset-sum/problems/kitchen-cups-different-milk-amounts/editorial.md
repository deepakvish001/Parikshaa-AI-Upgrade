## Problem

**Count the different amounts that can be made with at least one cup.**

```text
Input     Output
4         9
2 3 5 2
```

The cups hold 2, 3, 5 and 2 ml. The amounts that can be made are 2, 3, 4, 5, 7, 8, 9, 10 and 12, which is 9 amounts.

## Understand The Problem

- Each cup is used at most once, but two cups may have the same size.
- The same amount from two different choices is counted once.
- At least one cup is used, so 0 ml is not counted.

> **Note:** Every cup is at most 100 ml and there are at most 100 cups, so no amount is larger than 10^4.

## Coming Up With The Solution

### Example 1: three cups, two of them equal

Take cups 4, 4 and 7. Start with only 0. After the first 4, we have 0 and 4. After the second 4, we have 0, 4 and 8. After 7, we also get 7, 11 and 15. Above 0 the amounts are 4, 7, 8, 11 and 15, so the answer is 5.

**Why this example?** The two equal cups give 4 in two ways, and it must still be counted only once.

### Brute force

Make every choice of cups and put each total into a set. With 100 cups there are 2^100 choices.

### Optimal

There are very many choices but at most 10^4 totals. So keep one true/false box for each total. Start with only 0 true. For a cup of `x` ml, every true total `s` also makes `s + x` true. Walk `s` from the largest total so far down to 0, so that a total made with this cup is not extended by the same cup again. Finally count the true boxes and leave out 0.

## Writing The Solution

Read the input, call `countAmounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kitchen-cups-different-milk-am-run]]

The time complexity is O(n · S), S is the sum of all cups and the extra space is O(S).

Common mistake: counting the box for 0, or walking upward and using one cup many times.

**When the sums are small, store sums instead of choices.**
