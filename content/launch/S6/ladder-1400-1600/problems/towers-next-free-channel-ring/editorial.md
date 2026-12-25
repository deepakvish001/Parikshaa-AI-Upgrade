## Problem

**Give every tower the first free channel at or after its wish, going around the circle.**

```text
Input     Output
5 4       4 5 1 2
4 4 4 1
```

Channel 4 goes to the first tower, 5 to the second. The third finds 4 and 5 taken and wraps to 1. The fourth wishes 1 and moves on to 2.

## Understand The Problem

- The circle means channel 1 follows channel `n`.
- `q ≤ n`, so a free channel always exists.
- A given channel is never freed.

> **Note:** Channels only get taken, never released. So a jump over a taken block stays correct for ever.

## Coming Up With The Solution

### Example 1: a block that wraps around

Take 4 channels and wishes 3, 4, 3. The first tower takes 3. The second takes 4. The third finds 3 and 4 taken, goes around to 1 and takes it.

**Why this example?** It shows the wrap and a jump over two taken channels in one go.

### Brute force

Walk forward from the wish until a free channel appears. If 100000 towers all ask for channel 1, this is about 5 billion steps.

### Optimal

Keep `look[c]`, a pointer towards a free channel. A free channel points to itself. To answer a wish, follow the pointers until a channel points to itself, and shorten the path while walking. Give that channel, then point it to the next channel on the circle, `c % n + 1`. Each pointer jump skips a whole taken block, so the total work is small.

## Writing The Solution

Read the input, call `giveChannels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:towers-next-free-channel-ring-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: updating the pointer of the wished channel `x` instead of the channel `c` you really gave. Then `c` is given twice.

**When slots only fill up, a disjoint set finds the next free one quickly.**
