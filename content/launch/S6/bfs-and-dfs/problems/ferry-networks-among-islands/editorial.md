## Problem

**Count the groups of islands that ferries keep connected.**

```text
Input   Output
6 4     3
1 2
2 3
4 5
3 1
```

Islands 1, 2 and 3 reach each other. Islands 4 and 5 share one ferry. Island 6 has none. That is 3 networks.

## Understand The Problem

- A ferry works in both directions, so store it at both of its islands.
- An island with no ferry still counts as one network.
- Two ferry routes between the same islands do not make a new network.

> **Note:** The network is about reaching, not about a direct ferry. Islands 1 and 3 may be in one network only through island 2.

## Coming Up With The Solution

### Example 1: two short chains

Take 5 islands with ferries 1-4 and 2-3. Island 1 is unmarked: count 1, mark 1 and 4. Island 2 is unmarked: count 2, mark 2 and 3. Islands 3 and 4 are marked. Island 5 is unmarked: count 3.

**Why this example?** It shows that islands of one network need not have neighbouring numbers, and that a lonely island is counted.

### Brute force

Give each island its own number and copy the smaller number across every ferry until nothing changes. A long chain may need 60000 rounds of 60000 ferries, which is too slow.

### Optimal

Keep a mark for each island. Go from island 1 to island n. When an island is unmarked, add 1 and explore from it with a stack: take an island out, and push each unmarked neighbour after marking it. Every island is pushed once and every ferry is looked at twice.

## Writing The Solution

Read the input, call `countNetworks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ferry-networks-among-islands-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: marking an island only when it leaves the stack. The same island can then enter the stack many times.

**One search finds one whole group, so count the searches you start.**
