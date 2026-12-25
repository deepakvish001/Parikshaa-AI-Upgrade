## Problem

**Count walks of exactly K lanes from s to t that never go back along the lane just used, modulo 10^9 + 7.**

```text
Input        Output
4 4 1 1 21   2
1 2
2 3
3 1
3 4
```

The pendant island is a dead end, so only the two directions round the triangle remain.

## Understand The Problem

- Only the move straight back is banned; using a lane again later is fine.
- `K` may be 0 or as large as 10^18.
- Up to 435 lanes mean 870 directed lanes.

> **Note:** A state per directed lane works in theory, but a matrix of size 870 is far too big to raise to a power.

## Coming Up With The Solution

### Example 1: a ring of four

On a ring 1-2-3-4, a tour that never turns back keeps one direction. From island 1 with 6 legs, both directions end at island 3. So the count from 1 to 3 is 2, and from 1 to 1 it is 0.

**Why this example?** It shows that banning the way back changes the answer a lot, since plain walks on a ring are many.

### Brute force

Advance one leg at a time, remembering the previous island. With K near 10^18 this never ends.

### Optimal

Let W(k) count good walks of k lanes. Add one lane at the front of every good walk of k-1 lanes: this is A times W(k-1). Some results turn back at once. Removing the two first lanes leaves a good walk of k-2 lanes, starting at some island v. The bounce could use any lane of v except the one the walk continues on, so there are deg(v) - 1 bad choices. Hence W(k) = A W(k-1) - (D - I) W(k-2). For k = 2 nothing follows, so subtract D instead. Now keep the two last vectors together, and raise the 2n by 2n matrix with repeated squaring.

## Writing The Solution

Read the input, call `countCruises`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:island-cruise-that-never-turns-run]]

The time complexity is O((2n)^3 · log K) and the extra space is O(n^2).

Common mistake: using D - I also for k = 2, or D for every k.

**Count bad walks through a shorter good walk, and the state stays as small as the islands.**
