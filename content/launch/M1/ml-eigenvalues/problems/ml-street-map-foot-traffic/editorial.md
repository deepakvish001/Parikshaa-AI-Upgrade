## Problem

**Find the number of people at each corner when the crowd no longer changes from minute to minute.**

```text
Input         Output
1             200.000000000 100.000000000
2 1 0.5 300
1 0
0 1 1
```

200 and 100 stay as they are: half of 200 walks to corner 1, and the other 100 with the 100 of the dead end come back by bus.

## Understand The Problem

- Only the share of the width at the start of a street matters.
- A corner that no bus and no street reaches has a crowd of 0.
- The people on the bus are all who did not arrive on foot.

> **Note:** The steady crowd is an eigenvector with the eigenvalue 1 of the table of one minute. No other eigenvalue is larger than `stay` in size.

## Coming Up With The Solution

### Example 1: two corners with streets both ways

Both streets have width 1, the bus stops at corner 0, `stay` is 0.5 and 90 people walk. Start (90, 0). Next (45, 45), then (67.5, 22.5), then (56.25, 33.75). It settles at (60, 30).

**Why this example?** It swings around the answer, and each swing is half of the one before.

### Brute force

Write one linear equation for each corner and solve them. With 10,000 corners the table alone takes 800 MB and the solving far too long.

### Optimal

Keep only the streets. In each minute a street carries `stay` times its share of the crowd at its start; a weighted count by end corner adds this up. Whoever is missing from `walkers` came by bus. Repeat until the change is tiny.

## Writing The Solution

Read the input, call `crowd_at_corners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r (n + m)) for r minutes and the extra space is O(n + m).

Common mistake: Forgetting the dead ends. Their people vanish a little every minute and the sum falls below `walkers`.

**Move the crowd along the streets, put the missing people on the bus, and repeat.**
