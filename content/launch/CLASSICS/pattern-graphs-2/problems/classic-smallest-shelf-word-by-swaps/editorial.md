## Problem

**Make the smallest word when some pairs of places may swap freely.**

```text
Input    Output
zmbkac   acbkzm
3
1 3
3 5
2 6
```

Places 1, 3 and 5 are linked by the pairs, so z, b and a can be arranged as a, b, z. Places 2 and 6 swap m and c. Place 4 keeps k.

## Understand The Problem

- A pair `a b` lets the books at places `a` and `b` trade places.
- Pairs can be used again and again.
- Smallest means first in dictionary order, so the leftmost places should get the smallest letters.

> **Note:** A letter can move through a chain of pairs, even when no pair connects its start to its end directly.

## Coming Up With The Solution

### Example 1: two groups on a shelf of five

Take the word `edcba` with pairs 1 5 and 2 4. The first group holds places 1 and 5 with e and a, so it becomes a and e. The second holds places 2 and 4 with d and b, so it becomes b and d. Place 3 stays. The word is `abcde`.

**Why this example?** Two separate groups show that letters never cross from one group to another.

### Brute force

Try every pair on every word found so far and keep the smallest. A shelf of 12 books can already give hundreds of millions of words, so this stops working very early.

### Optimal

Think of places as nodes and pairs as edges. Inside one connected group, swaps along the edges can produce every arrangement of the letters. So join the two places of each pair with union find. Collect the places of each group, which come out from left to right. Sort the letters of that group and give the smallest letter to the leftmost place, the next to the next, and so on. No group can affect another, so each is best on its own.

## Writing The Solution

Read the input, call `smallestShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-smallest-shelf-word-by-run]]

The time complexity is O((n + m) · α(n) + n log n) and the extra space is O(n + m).

Common mistake: applying each swap only when it makes the word smaller. A small letter may need to pass through a worse word to reach the front.

**Free swaps along pairs mean every connected group can be sorted by itself.**
