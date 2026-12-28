## Problem

**Find the nearest old message by opening bundles in order of their floor, and count every distance worked out.**

```text
Input     Output
1         2 2.000000 6
6 2 2 3   1 4.000000 8
3 4 0
1 0 0
10 0 1
12 1 1
20 20 2
10 3 1
0 0 5
11 0 4
20 20 0
8 0
5 0
```

The first new message opens one bundle and pays 6, the second opens two and pays 8; the bundle at (20, 20) stays shut both times.

## Understand The Problem

- The centres are paid for each new message, even if only one bundle is opened.
- Opening a bundle always pays for all its messages.
- When $q$ lies inside a bundle, the floor is 0 and not a negative number.

> **Note:** Why the floor is right: going from $q$ to $x$ and on to the centre is never shorter than the straight way, so $\|q - c\| \le \|q - x\| + \|x - c\|$, and the last part is at most $R$.

## Coming Up With The Solution

### Example 1: two bundles on a line

Bundle 0 has centre 10, radius 3 and messages 8 and 13. Bundle 1 has centre 30, radius 6 and messages 25 and 36. For `q = 15` the floors are 2 and 9. Opening bundle 0 gives distance 2, and 9 is larger, so stop. Paid: 2 + 2 = 4.

**Why this example?** One small distance shuts a whole bundle without a look inside.

### Brute force

Working out every distance costs 20 million of them for 1000 new messages, and it does not give the count.

### Optimal

A stable sort by bundle number makes each bundle one slice, with rising message index inside, so the first smallest value of a slice obeys the tie rule. One table holds all floors. Walk along the sorted floors, stop at the first one above the best, and work out each opened slice in one step. Because floors rise, nothing after the stop can be better.

## Writing The Solution

Read the input, call `open_few_bundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m B (d + log B)) plus the messages of the opened bundles and the extra space is O(n d + m B d).

Common mistake: Going by the distance to the centre. A far centre with a large radius may reach nearer than a close, small bundle.

**A cheap lower bound that is already too large saves all the work behind it.**
