## Problem

**Find the first moment when no network is without a generator.**

```text
Input   Output
6 2 5   4
1 5
1 2
3 4
2 6
4 5
2 3
```

Four towers start dark. Cables 1, 2 and 3 leave 3, 2 and 1 dark networks. Cable 4 joins the last one to a powered tower, so the answer is 4.

## Understand The Problem

- A network is powered if any one of its towers has a generator.
- The answer 0 is possible, when every tower has a generator.
- Once all networks are powered they stay powered.

> **Note:** A cable never creates a new dark network, so the dark count only falls.

## Coming Up With The Solution

### Example 1: two dark networks meet

Towers 1 to 5 with a generator on tower 5. There are 4 dark networks. Cable 1-2 makes 3. Cable 3-4 makes 2. Cable 2-3 makes 1, although no new power arrived. Cable 4-5 makes 0.

**Why this example?** Joining two dark networks also lowers the count, which is easy to miss.

### Brute force

After every cable search all networks and look for a generator in each. That is order n per cable.

### Optimal

Keep a disjoint set union with a power flag at each leader, and the count of dark networks, starting at n minus g. When a cable joins two different leaders, the count falls by one unless both sides are powered. The new leader is powered if either side was. Return the cable number when the count reaches zero.

## Writing The Solution

Read the input, call `backupReady`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-tower-network-has-backup-run]]

The time complexity is O(n + m · α(n)) and the extra space is O(n).

Common mistake: lowering the count only when power reaches a dark network, and forgetting dark plus dark.

**Keep the number of bad sets, not a check of all sets.**
