## Problem

**Find the smallest expected bill without tests, with a list of tests fixed in advance, and with tests chosen one by one.**

```text
Input   Output
2       20.000000 15.200000 15.200000
2 2 1   30.000000 30.000000 30.000000
80 20
0 100
30 30
4 2
90 10
20 80
2 2 0
50 50
0 100
30 30
```

In case 1 of sample 1 the test costs 4 and lowers the cost of acting from 20 to 11.2, so it is worth buying: 15.2.

## Understand The Problem

- The price is part of the bill, also when the reading changes nothing.
- `stepwise` is never worse than `listed`, and `listed` never worse than `now`.
- A reading with chance 0 must not lead to a division by 0.

> **Note:** Two tests can be worthless alone and priceless together. A rule that buys a test only if it helps at once will miss them.

## Coming Up With The Solution

### Example 1: a test after a test

Say 0.3 of the time a first test leaves a doubtful case with cost 40, and a second test for 10 would bring it to 20. Undivided, that is 12 against 6 + 3. The second test is bought only there, so its price counts 3 and not 10.

**Why this example?** It shows why a price is multiplied by the chance of the branch.

### Brute force

Follow the whole tree of plans with the true chances after each reading. The same readings in another order are worked out again, which grows like m factorial.

### Optimal

A situation is a set of readings, so a table with `O + 1` places for each test holds all of them. In each cell keep prior times likelihoods. Its best action costs the smallest weighted sum. Then go from many tests taken to few: a cell takes the smaller of acting and, for some test, price times the cell's chance plus the sum of the cells for its readings. For a list, add up the cost of acting over the cells with exactly those tests read.

## Writing The Solution

Read the input, call `plan_costs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((O + 1)^m (A S + m^2)) and the extra space is O((O + 1)^m S).

Common mistake: Judging a test by its effect on the very next action only. The option to go on has a value too.

**Do not divide, and all branches simply add up.**
