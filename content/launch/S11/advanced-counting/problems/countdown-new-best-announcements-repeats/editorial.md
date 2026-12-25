## Problem

**Count the different rating orders in which exactly k songs beat everything before them.**

```text
Input       Output
5 2         26
1 3 1 4 2
```

Sample 1 has ratings 1, 3, 1, 4, 2 and asks for 2 shouts. Adding the ratings from 4 down to 1 gives 26 such orders.

## Understand The Problem

- Only the list of ratings matters, so equal slips are one kind.
- A shout needs a strictly higher rating.
- At most one song of each rating can get a shout.

> **Note:** The number of shouts never exceeds the number of different ratings.

## Coming Up With The Solution

### Example 1: one high rating and two low ones

Take ratings 5, 2, 2 and k = 2. Place 5 first: one order, one shout. Then add the two 2s. In front means the order starts with 2: C(2,1) = 2 ways. So two orders, 2 2 5 and 2 5 2, have two shouts.

**Why this example?** The two equal low songs show that only one of them can ever get a shout.

### Brute force

Make all orders and count. Twelve slips already give 479 million orders.

### Optimal

Lower songs never affect the shouts of higher songs, so add ratings from high to low. When c equal songs join m placed ones, merge them in C(m+c, c) ways. A new song in front gets one shout, and no other new song can, since the front one is equal to it or higher than the rest. That happens in C(m+c-1, c-1) ways; the other C(m+c-1, c) ways add none. Keep ways[s] and update it for each group.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:countdown-new-best-announcemen-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: treating equal slips as different, or giving every low copy its own shout.

**Insert from the top down, then only the front position can change the count.**
