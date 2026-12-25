## Problem

**List every day on which station v can be checked when the branch order is free.**

```text
Input           Output
8 5             3 5 6 8
1 1 1 3 2 2 4
```

Stations 1 and 3 are above station 5. The side branches have 3 and 2 stations. The possible extra amounts are 0, 2, 3 and 5, giving days 3, 5, 6 and 8.

## Understand The Problem

- A branch once entered is finished completely.
- Branches inside v's own branch come after v and never matter.
- The order between different stations of the path is fixed.

> **Note:** There are far too many orders to try, but only one thing per side branch matters: before or after v.

## Coming Up With The Solution

### Example 1: two equal side branches

Let the base have three branches: a chain of 2, another chain of 2, and station v alone. The extra amounts are 0, 2 or 4, so v is checked on day 2, 4 or 6. Day 3 is impossible.

**Why this example?** Equal sizes must each be usable, and some days stay impossible.

### Brute force

Keep a table of reachable sums and add one side branch at a time. With 100000 small branches this is 10 billion steps.

### Optimal

Before v come exactly its ancestors, plus some side branches hanging from them. A side branch is a whole subtree, so it is one unbroken stretch of days, fully before or fully after v. The choices are independent. So the answer is depth + 1 plus any subset sum of the side sizes. Those sizes add up to less than n, so there are only about 450 different sizes. Split the count of each size into 1, 2, 4 and the rest, and shift a bitset once for each bundle.

## Writing The Solution

Read the input, call `arrivalDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:days-the-ropeway-inspector-can-run]]

The time complexity is O(n + n·sqrt(n)/64) and the extra space is O(n).

Common mistake: looking only at the siblings of v and not at the branches higher up.

**When whole blocks can be placed before or after, the positions are subset sums of block sizes.**
