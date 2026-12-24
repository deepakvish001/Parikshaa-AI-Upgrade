## Problem

**Say which photo a frame held right after a given photo had arrived.**

```text
Input        Output
7 2 4        3
0 5 7 12 4   4
5 1          0
7 2          6
1 2
7 1
```

Frame 1 receives photos 1, 3 and 6, and frame 2 receives 2 and 4. After photo 5 the last one in frame 1 is 3.

## Understand The Problem

- The first `k` photos fill the frames without any draw.
- A later photo `i` is shown with chance k out of i, and takes one frame.
- A question looks back: only photos up to `t` count.

> **Note:** The frame never becomes empty again after its first photo.

## Coming Up With The Solution

### Example 1: one frame

Take 1 frame, 4 photos and draws 0, 1, 4 for photos 2, 3, 4. The places are 1, 2 and 1. So the list of frame 1 is 1, 2, 4. After photo 3 it shows 2, and after photo 4 it shows 4.

**Why this example?** Photo 3 is rejected, so the answer at moment 3 is an older photo.

### Brute force

Replay the stream for every question. With 50000 photos and 50000 questions this is billions of steps.

### Optimal

Replay the stream only once. Whenever photo `i` enters frame `p`, append `i` to the list of `p`. The lists are increasing by themselves, and together they hold at most `n` photos. For a question, binary search the list of `f` for the last photo not above `t`, and print 0 if there is none.

## Writing The Solution

Read the input, call `framePhotos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:photo-frames-after-nth-picture-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: searching for photos strictly below `t`, which misses the photo that arrived at that very moment.

**To ask about the past, keep every change with its time.**
