## Problem

**Compute the conditional entropy and the best error of a table, and the range of best errors that the same K and entropy allow.**

```text
Input   Output
2       0.4056391 0.1250000 0.0809846 0.2028195
2 2     0.7500000 0.2500000 0.1472032 0.3750000
3 0
1 4
3 3
2 0 1
0 2 1
0 0 2
```

In case 2 only the third opening is in doubt, for half of the games: 1.5 bits times 0.5 is 0.75, and half of those guesses fail, 0.25.

## Understand The Problem

- The best rule takes the likeliest member for each opening, so `err` is 1 minus the sum of the column maxima.
- Shares are taken inside an opening (a column), not inside a member.
- `low` and `high` depend only on `K` and `H`.

> **Note:** This is a data check before training. If the features leave 1.2 bits about 4 classes, no network can go below the `low` of 1.2 bits, however large it is.

## Coming Up With The Solution

### Example 1: one bit, three members

H = 1, K = 3. Two members half and half give err 0.5, and that is `high`. For `low` solve h(e) + e = 1: e = 0.2 gives 0.922, e = 0.23 gives 1.008, and the root is near 0.227.

**Why this example?** One and the same bit of doubt can cost 23 or 50 wrong guesses in a hundred.

### Brute force

Try many random tables with this H and note the errors. The edges are found only roughly, for they are met by very special tables.

### Optimal

Take one opening with error `e`. Its entropy is largest when the wrong part is shared evenly by the other K - 1 members: h(e) + e log2(K - 1). This curve is concave, so averages over openings stay under it, and `low` is its root. Its entropy is smallest when as many members as possible share the top chance. Averaging cuts off the bulges between the corners, where `m` members are equal, and leaves straight strings between neighbours. `high` is read off that line.

## Writing The Solution

Read the input, call `error_facts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K R) and the extra space is O(K R).

Common mistake: Using H / 2 for `high` with many classes. It holds up to one bit; two bits allow 0.75, not 1.

**Solve one case, then ask what averaging can add.**
