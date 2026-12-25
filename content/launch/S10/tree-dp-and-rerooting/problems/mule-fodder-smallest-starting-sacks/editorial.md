## Problem

**Find the smallest fodder load that lets the mule visit every village and return.**

```text
Input      Output
4          2
0 1 20 0
1 1 3
3 2 4
```

The branch of village 3 gains fodder, so it is done first with 2 kg. The branch of village 2 loses fodder and is done after, when the stock is large.

## Understand The Problem

- A branch is a village with everything beyond it, plus the path to it.
- Each path is walked down once and back once.
- The stock is checked at every moment, also in the middle of a path.

> **Note:** The answer can pass 32 bits, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: a cheap gain and a costly loss

Village 1 has two branches and no gift. Branch A needs 2 kg and then leaves you 6 kg richer. Branch B needs 7 kg and leaves you 7 kg poorer. A first needs only 2 kg, because after A you hold 8. B first needs 7 kg.

**Why this example?** It shows that the order alone changes the answer, while the total eaten stays the same.

### Brute force

Search every order of visits over all sets of visited villages. It is exponential and works only for about 15 villages.

### Optimal

Describe a branch by two numbers: `need`, the smallest stock to finish it, and `change`, the stock after it minus the stock before. Two branches in a row are again such a pair, so the whole tree can be built bottom-up. At a village, take gaining branches first, since they only help what follows; among them the smallest need first. Then take losing branches; swapping two neighbours shows that the larger `need + change` should go first. Walk down, collect the gift, chain the children in this order, walk back, and record the new pair.

## Writing The Solution

Read the input, call `smallestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mule-fodder-smallest-starting-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting every branch by need only. A losing branch with a small need can eat what a later one wanted.

**When each job has a need and a change, sort by an exchange argument, at every node.**
