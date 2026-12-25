## Problem

**Find the parties of villages, the villages whose message reaches everyone, and the biggest party.**

```text
Input   Output
4 5     3 1 2
3 1
3 2
4 1
4 2
1 2
```

Village 2 reaches 1, and 1 and 2 reach 3 and 4. Nothing comes back, so there are three parties and one herald.

## Understand The Problem

- A listed pair removes one direction only.
- A party is a strongly connected component of the graph of working horns.
- That graph can have about 2.5 billion edges, while the list has at most 60000 pairs.

> **Note:** A pair may be blocked in both directions, so two parties can be completely cut off from each other. Then there is no herald at all.

## Coming Up With The Solution

### Example 1: a one-way chain with one extra block

Take 3 villages with blocked pairs 2 1, 3 1 and 3 2. Village 1 reaches 2 and 3, and village 2 reaches 3. Nothing goes back, so there are 3 parties and 1 herald.

**Why this example?** In a one-way chain only the party at the top is made of heralds.

### Brute force

Search from every village, trying every other village as the next step. This takes about n³ steps, far beyond the limit.

### Optimal

Kosaraju needs only one thing: an unvisited neighbour. Keep the unvisited numbers in a union-find that jumps over visited ones. Each village remembers where its scan stopped. Every number it looks at is either taken as a child or is blocked, so all scans together cost about n + m. The second pass uses the pairs turned around, in reverse finish order. Its first tree is a party that nothing enters. One more search from it tells whether it reaches all villages.

## Writing The Solution

Read the input, call `hornGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:horns-blocked-by-rock-spurs-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: joining villages only when they hear each other directly. A circle of three villages is one party too.

**When the missing edges are few, search the unvisited set and pay only for the skips.**
