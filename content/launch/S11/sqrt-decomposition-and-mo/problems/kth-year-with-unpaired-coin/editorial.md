## Problem

**For each section, find the k-th smallest year that has an odd number of coins in it.**

```text
Input           Output
7 4             9
4 9 4 2 9 9 6   -1
1 3 1           4
3 3 2           6
2 5 2
1 7 2
```

In trays 1 to 7 the years with an odd number of coins are 2, 6 and 9. Year 4 has two coins, so it is paired. With k = 2 the answer is 6.

## Understand The Problem

- Only trays `l` to `r` count.
- A year is unpaired when its count in the section is odd.
- `-1` means there are fewer than k such years.

> **Note:** Whether a count is odd cannot be got by subtracting prefix totals of the number of odd years, so the window itself is needed.

## Coming Up With The Solution

### Example 1: one coin moves

Take coins 3 5 3 5 5. The unpaired years of all five trays are only 5. Drop tray 1: year 3 now has one coin, so the unpaired years are 3 and 5, and the second is 5.

**Why this example?** One coin that leaves flips one year, and nothing else changes.

### Brute force

For every question, flip each coin of the section in a set and sort it. That is up to n steps and more for one question, far too slow.

### Optimal

Answer offline in Mo order, so the two ends move about n · √q times in all. Each move flips a flag for the year and adds or removes 1 in the count of its block of 316 years. To answer, skip whole blocks while their count is smaller than k, lowering k, and then walk inside one block. The move is O(1) and the question O(√V). A tree or set would make the millions of moves pay a logarithm.

## Writing The Solution

Read the input, call `unpairedYears`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-year-with-unpaired-coin-run]]

The time complexity is O(n · √q + q · √V) and the extra space is O(n + V + q).

Common mistake: keeping a sorted set and stepping k elements through it, which costs O(n) for one question.

**Inside Mo, choose a structure with a very cheap update, even if the question costs more.**
