An editor is joining a film. The reel is a `deque<int>` of frame numbers, first frame at the front. New clips arrive from the studio, and each clip must keep its own frame order.

**Write these four functions:**

- `void addFront(deque<int>& reel, const vector<int>& clip)`: the whole clip goes before the first frame of the reel.
- `void addBack(deque<int>& reel, const vector<int>& clip)`: the whole clip goes after the last frame.
- `void addAfterTitle(deque<int>& reel, const vector<int>& clip)`: the clip goes right after the first frame (the title). If the reel is empty, the clip becomes the reel.
- `vector<int> lastFrames(const deque<int>& reel, int m)`: the last `m` frames, **the very last one first**. If the reel has fewer than `m` frames, give all of them.

The program around them is written for you. A clip of `k` frames starting at number `x` holds `x, x+1, …, x+k-1`. The reel can become long, so adding a clip must not rebuild the whole reel.
