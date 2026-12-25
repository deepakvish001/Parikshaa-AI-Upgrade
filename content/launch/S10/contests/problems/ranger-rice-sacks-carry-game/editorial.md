## Problem

**For many subtree games of carrying sacks towards the top, find the winner while the piles change.**

```text
Input       Output
5 6 2       ABAB
1 2 3 1
5 1 2 3 4
2 1
1 5 3
2 1
2 2
1 4 2
2 2
```

The winner is A when the XOR of the camps with an odd number of moves is not zero, which gives ABAB.

## Understand The Problem

- The store is the camp of the question, not always camp 1.
- A move carries sacks k camps, or less when the store is nearer.
- Sacks at the store are out of the game.

> **Note:** A camp at distance r needs r divided by k, rounded up, moves.

## Coming Up With The Solution

### Example 1: a chain with k = 2

Take a chain below the store with 3, 5 and 3 sacks at distances 1, 2 and 3 and k = 2. The first two camps need one move and the third needs two. The XOR is 3 XOR 5 = 6, so Asha wins: she takes 2 sacks from the second camp to the store.

**Why this example?** It shows that the distance itself does not matter, only the parity of the number of moves.

### Brute force

Searching all game states explodes, and even the XOR by walking the subtree costs n for every game.

### Optimal

Call a pile odd when it needs an odd number of moves. If the XOR of odd piles is zero, every move breaks it: taking from an odd pile changes it, and moving from an even pile adds sacks to an odd pile. If it is not zero, one odd pile can be reduced to make it zero. So the XOR decides. Camp u is odd for v when (depth u - depth v - 1) mod 2k is below k. An Euler tour turns the subtree into a range. Keep an XOR Fenwick tree for each remainder of depth v: a change updates k of them, a game reads one.

## Writing The Solution

Read the input, call `sackGame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ranger-rice-sacks-carry-game-run]]

The time complexity is O((n + q · k) log n) and the extra space is O(n · k).

Common mistake: using the depth from camp 1, or counting every odd distance.

**In a staircase game only the odd stairs count.**
