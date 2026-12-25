## Problem

**Keep a few videos offline and remove the least used one when a new one needs room.**

```text
Input    Output
2 6      -1
D 1 10   -1
D 2 20   10
R 1      2
D 3 30   -1
R 2      30
R 3
```

After `resume(1)` video 1 has 2 uses and video 2 has 1, so video 3 removes video 2. Asking for 2 then gives -1.

## Understand The Problem

- A use is a `download` or a successful `resume`.
- Ties between equal counts go to the oldest last use.
- A removed video loses its count.

> **Note:** Counting uses costs extra memory next to each video, but it lets an often watched video survive a burst of new ones.

## Coming Up With The Solution

### Example 1: two slots and one favourite

With 2 slots, download 4, then 8, then download 4 again. Now 4 has 2 uses. Downloading 9 removes 8. Downloading 3 next removes 9, which has 1 use, not 4.

**Why this example?** The newest video 9 leaves before the older 4, which shows that the count comes before age.

### Brute force

Keep count and last use time for each video and search all of them when one must go. With 25000 slots and 25000 removals that is hundreds of millions of steps.

### Optimal

Keep one group per use count, each in order of last use. A use takes the video from group c and appends it to group c + 1. To remove, take the front of the smallest group. That smallest count changes in only two ways: it moves up by one when its group empties on a use, and becomes 1 when a new video arrives.

## Writing The Solution

Make one `OfflineShelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:offline-videos-least-watched-run]]

The time complexity is O(q) and the extra space is O(slots).

Common mistake: forgetting to reset the smallest count to 1 for a new video, or not counting a repeated download as a use.

**Buckets by count, order by time inside each, and one number for the lowest bucket.**
