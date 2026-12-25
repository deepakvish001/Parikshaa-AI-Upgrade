## Problem

**Count the pairs of oases with both an odd and an even trip that uses no track twice.**

```text
Input   Output
7 6     9
1 2
2 3
3 1
3 4
4 5
6 7
```

Oases 1 to 5 are connected, 10 pairs, and 6 and 7 are 1 pair. The ring 1, 2, 3 is odd. Without it 4 and 5 stay together, and 6 and 7. So 11 − 1 − 1 = 9.

## Understand The Problem

- Tracks vanish, oases do not.
- Double tracks are two different tracks.
- Pairs that are not connected never count.

> **Note:** The ring must be reached and left without using a track twice.

## Coming Up With The Solution

### Example 1: a ring in a side street

Tracks 1-2, 2-3, 3-4, 4-5, 5-3. The ring 3, 4, 5 is odd, and 2-3 is a single link. Pair 1, 2 cannot use the ring. The other 9 of the 10 pairs contain 3, 4 or 5, and they are all flexible.

**Why this example?** The ring is close to 1 and 2, but there is no way back from it.

### Brute force

A state is the place and the set of used tracks, up to 2^70000 sets.

### Optimal

A track whose loss splits the map, a bridge, is crossed at most once and only if it lies on the way. The other tracks form parts without bridges. If a part has no odd cycle, its trips between two places have one parity. If it has one, from every x in it two ways without a common track lead to the odd cycle, so every two places x, y have both parities, also x = y. So a pair is flexible exactly when the path of parts between them has an odd part. In a depth-first tree, a track to an ancestor at an even distance shows an odd cycle in its part. Count all connected pairs, and subtract the pairs inside groups of even parts that are joined by bridges.

## Writing The Solution

Read the input, call `flexiblePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tracks-gone-after-one-day-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent by its number. A second track to the parent is a real way back.

**When edges can be used once, cut at the bridges and ask what each part can do.**
