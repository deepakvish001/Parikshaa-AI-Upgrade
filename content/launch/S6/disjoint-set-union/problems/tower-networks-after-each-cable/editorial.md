## Problem

**Print the number of separate networks after every cable.**

```text
Input   Output
5 4     4
1 2     3
3 4     2
2 3     2
1 4
```

There are 5 towers, so we start at 5. The cables 1-2, 3-4 and 2-3 each join two networks, giving 4, 3 and 2. The cable 1-4 joins towers that are already linked, so the count stays 2.

## Understand The Problem

- A network is a set of towers linked directly or through others.
- A tower with no cable is still a network.
- Every cable needs its own line of output.

> **Note:** A cable can lower the count by at most 1, and only if it joins two different networks.

## Coming Up With The Solution

### Example 1: two small networks that meet

Take 6 towers. Cable 2-5 gives 5 networks. Cable 4-6 gives 4. Cable 5-6 joins the two pairs into one network of four towers, so 3 networks remain. Cable 2-4 is inside that network, so the answer is still 3.

**Why this example?** The last cable links two towers that were never linked directly, yet it changes nothing.

### Brute force

After each cable, search the whole map again and count the groups. That is about n plus m steps per cable, so billions in the worst case.

### Optimal

Keep a parent pointer for every tower, so each network has one leader. Start the count at n. For a cable, find the two leaders while shortening the paths. If they differ, hang the smaller network under the bigger one and reduce the count. Print the count after every cable.

## Writing The Solution

Read the input, call `networkCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tower-networks-after-each-cabl-run]]

The time complexity is O(n + m · α(n)) and the extra space is O(n).

Common mistake: subtracting 1 for every cable, which counts cables instead of merges.

**The count of groups changes only on a real merge.**
