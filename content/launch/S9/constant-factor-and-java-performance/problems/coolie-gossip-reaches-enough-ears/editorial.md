## Problem

**For each news, find the first chat after which at least k coolies know it.**

```text
Input   Output
4 3 3   2 2 3 -1
1 2
3 2
3 4
```

Chat 1 joins 1 and 2. Chat 2 gives coolie 3 the news 1 and 2, so both reach 3 coolies at chat 2. Chat 3 takes news 1, 2 and 3 to coolie 4, so news 3 reaches 3 coolies at chat 3. News 4 is known only by coolies 3 and 4.

## Understand The Problem

- A chat works in both directions and uses what both know at that moment.
- A news is never forgotten, so its count only grows.
- `k = 1` gives 0 for every news.

> **Note:** All news move through the same chats, so one pass can serve all of them.

## Coming Up With The Solution

### Example 1: three coolies in a row

With chats (1,2), (2,3) and k = 3: after chat 1 coolies 1 and 2 hold news 1 and 2. In chat 2 coolie 3 gets news 1 and 2, and coolie 2 gets news 3. News 1 and 2 are answered with 2, news 3 gets -1.

**Why this example?** It shows that the two sides of a chat learn different things.

### Brute force

Follow one news at a time through all chats. That is 12000 times 60000, about 700 million steps.

### Optimal

Give every coolie a bitset of news. For a chat take the OR. The bits missing on one side are new there, and each adds 1 to the count of its news. There are at most n² such additions. To go faster, store the counts sideways: plane `p` holds bit `p` of all counts, and adding a mask is a ripple carry over the planes. Start each counter at `2^w - (k-1)`, so the carry out of the top marks the moment it reaches k.

## Writing The Solution

Read the input, call `enoughAt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coolie-gossip-reaches-enough-e-run]]

The time complexity is O(m · n / 64 + n²) and the extra space is O(n² / 64).

Common mistake: thinking that what coolie i knows says how far news i has gone. These are a row and a column of the same table.

**When the same walk repeats for many sources, give each source one bit and walk once.**
