## Problem

**For every call, name the village that is served right after `x`, or -1.**

```text
Input       Output
5           4 -1 9
5 9 2 7 4
3
9 2 7
```

The order of the round is 7 9 4 5 2. So 9 is followed by 4, 2 is last, and 7 is followed by 9.

## Understand The Problem

- The tree numbers are all different.
- The order is left path, village, right path.
- The same `x` may be asked again and again.

> **Note:** The tree does not change between calls, so the order can be made once.

## Coming Up With The Solution

### Example 1: three villages on a bend

Take `6 -1 9 8`. The order is 6, 8, 9. After 6 comes 8, after 8 comes 9, and 9 is last.

**Why this example?** The answer after the post office village is deep on the right side, not the right child itself.

### Brute force

Walk all the paths for each call and take the next entry. With 50000 villages and 50000 calls this is about 2.5 billion steps, far too slow.

### Optimal

The order of the inorder walk is fixed. Make it once, using your own stack so that a long path is safe. Then store, for every number, the number after it in the list, with -1 for the last one. Each call is now a single lookup. The total work is the walk plus one step per call.

## Writing The Solution

Read the input, call `nextVillages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:next-village-on-the-postman-ro-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: answering with the right child. The next village is the left-most one on the right path, or a village higher up.

**Build the order once, then look things up.**
