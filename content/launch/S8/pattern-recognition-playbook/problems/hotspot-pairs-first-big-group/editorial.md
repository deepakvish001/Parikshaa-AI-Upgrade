## Problem

**Find the first link after which some group holds at least `k` phones.**

```text
Input   Output
5 4 3   4
1 2
3 4
2 1
4 1
```

After links 1 and 2 the groups have 2 phones each. Link 3 joins 2 and 1, which are together already. Link 4 joins the two groups, so a group has 4 phones.

## Understand The Problem

- A group is everything you can reach through links, not only direct neighbours.
- Links arrive in order, and the answer is a position in that order.
- A link inside one group changes nothing.

> **Note:** Groups only merge and never break. That is what lets us keep just one size for each group.

## Coming Up With The Solution

### Example 1: two small groups and a repeated link

Take 6 phones with `k = 4` and links `1 2`, `3 4`, `2 1`, `4 5`, `5 6`. After link 1 the size is 2. Link 2 gives another group of 2. Link 3 changes nothing. Link 4 gives 3. Link 5 gives 4, so the answer is 5.

**Why this example?** The repeated link shows that sizes must be added only for two different groups.

### Brute force

After every link, search the network from that link and count phones. With a chain of 50000 links this is about 1.25 billion visits.

### Optimal

Keep for each group a tree with a leader at the top, and the size at the leader. For a link, find both leaders. If they differ, hang the smaller tree under the bigger one and add the sizes. Only this group changed, so only its size needs to be checked. Shortening paths while searching keeps each step tiny.

## Writing The Solution

Read the input, call `firstBig`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hotspot-pairs-first-big-group-run]]

The time complexity is O((n + m) · α(n)) and the extra space is O(n).

Common mistake: adding sizes without first checking that the two leaders are different. A repeated link then doubles a group on paper.

**Merging groups and asking their size is the sign for union-find.**
