## Problem

**Find the k-th smallest tile and its frame, using only tile-in-frame tests and at most 30n + 100 of them.**

```text
Input     Output
4 2       4 1
3 1 4 2
2 4 1 3
```

The tiles have sizes 3, 1, 4, 2, so the second smallest tile is tile 4. Frame 1 has size 2, so it fits.

## Understand The Problem

- `ask(i, j)` compares a tile with a frame, never two of one kind.
- The answer is two numbers: a tile and the frame that fits it.
- The limit is a small multiple of n, far below n log n for large n.

> **Note:** The hidden order may be sorted or reversed, so a fixed rule for the pivot can be bad every round.

## Coming Up With The Solution

### Example 1: two rounds

Take tile sizes 5, 2, 4, 1, 3 and k = 4. Suppose the pivot frame has size 2. One tile is smaller, one fits, three are bigger, so the fitting tile has rank 2. Keep the three bigger tiles and frames and look for rank 2 among them. A pivot of size 4 has one smaller tile, so it has rank 2, and it is the answer.

**Why this example?** It shows that after a round half of the work disappears and k is lowered when we go to the bigger side.

### Brute force

Take each frame, try all tiles, and count the smaller ones. This needs about n^2 tests, 2.5 billion for n = 50000.

### Optimal

Pick a random frame and test every candidate tile against it. This finds its tile and splits the other tiles. Now test that tile against every other candidate frame, which splits the frames the same way. The rank of the pair is one more than the number of smaller tiles. If it is k, stop. Otherwise keep one side, for tiles and frames together, and lower k when you go up. A random pivot leaves a constant share behind on average, so all rounds together cost about 7n tests.

## Writing The Solution

Read the input, call `kthPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tiles-and-frames-kth-pair-run]]

The time complexity is O(n) expected and the extra space is O(n).

Common mistake: taking the first remaining frame as the pivot. On sorted input each round then removes only one tile.

**When two sets cannot be compared inside, each one is the ruler for the other.**
