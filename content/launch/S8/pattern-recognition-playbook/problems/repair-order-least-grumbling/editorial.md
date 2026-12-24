## Problem

**Order the phones, and send at most one away, so that the total of grumble points is smallest.**

```text
Input   Output
4       11
3 1
1 2
4 4
2 1
```

The best order costs 39. Sending the phone with 4 minutes and weight 4 saves 28, so 11 is left.

## Understand The Problem

- `t` is the work time and `w` is how fast the owner grumbles.
- Points are counted up to the minute the phone is ready.
- The phone sent away costs nothing and takes no time.

> **Note:** The total can be far above 2^31, so use 64 bits.

## Coming Up With The Solution

### Example 1: three phones with one heavy owner

Take phones (2 minutes, weight 1), (1, 3) and (3, 3). By minutes per weight the order is (1, 3), (3, 3), (2, 1), with finish times 1, 4 and 6 and points 3, 12 and 6, total 21. Sending the middle phone saves its 12 points and also 3 minutes for the one behind it, 3 more points, so 15 in all. The answer is 6.

**Why this example?** It shows that the saving has two parts: the removed owner's points and the time saved for those behind.

### Brute force

Try each phone as the one sent away, and each order of the rest. Already at 12 phones this is billions of orders.

### Optimal

Look at two neighbours with minutes `a`, `b` and weights `p`, `q`. Putting the first one first adds `q·a` to the second; the other way adds `p·b`. So the first should lead when `a·q < b·p`, that is, by smaller minutes per weight. Sort once. Removing a phone does not change the order of the others. Its saving is its own `w × C`, plus its minutes times the total weight behind it. Walk the sorted line once and keep the largest saving.

## Writing The Solution

Read the input, call `leastGrumbling`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repair-order-least-grumbling-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by repair time only, which ignores how fast each owner grumbles.

**Find the order by swapping two neighbours, then price a removal with prefix and suffix sums.**
