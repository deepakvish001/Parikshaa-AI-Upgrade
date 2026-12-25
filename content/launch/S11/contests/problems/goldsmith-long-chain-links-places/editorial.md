## Problem

**Follow block turns and block moves on a chain of up to 10^9 links, and answer which link is at a place and where a link is.**

```text
Input     Output
10 5      6
1 3 6     7
3 3       4
2 2 4 7
4 2
3 2
```

The first order turns places 3 to 6. The third order moves three links behind four others.

## Understand The Problem

- A stretch is given by places, not by link numbers.
- `k` counts places in the finished chain.
- Type `4` asks about a link number.

> **Note:** A turned piece holds numbers that go downwards, so a cut must respect the direction.

## Coming Up With The Solution

### Example 1: a chain of six links

From `1 2 3 4 5 6`, turning places 2 to 5 gives `1 5 4 3 2 6`. Link 4 is now at place 3.

**Why this example?** The turned part is one piece that runs downwards.

### Brute force

Keep the pieces in a plain list and walk it for every order. The list grows with the orders, so the total time grows with the square of their number.

### Optimal

Only the ends of stretches ever cut the chain, so keep pieces of consecutive numbers, each with a start, a length and a direction. Put the pieces in a treap ordered by place, with subtree sizes and a lazy turn mark. A split that lands inside a piece makes two pieces. A turn marks the middle tree, and a move splits and joins. All numbers asked by type `4` are known in advance, so give each its own piece at the start. To find its place, walk up to the root, push the marks from the top down, and add the sizes that lie to the left.

## Writing The Solution

Read the input, call `chainAnswers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:goldsmith-long-chain-links-pla-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: reading the place of a node before the waiting turn marks above it are applied.

**Compress what stays together, and keep parent links when you need to ask backwards.**
