Write four functions on a film reel, a `deque<int>` of frame numbers with the first frame at the front. A clip keeps its own frame order.

- `void addFront(deque<int>& reel, const vector<int>& clip)`: the whole clip goes before the first frame.
- `void addBack(deque<int>& reel, const vector<int>& clip)`: the whole clip goes after the last frame.
- `void addAfterTitle(deque<int>& reel, const vector<int>& clip)`: the clip goes right after the first frame (the title). If the reel is empty, the clip becomes the reel.
- `vector<int> lastFrames(const deque<int>& reel, int m)`: the last `m` frames, **the very last one first**. With fewer than `m` frames, give all.

A clip of `k` frames starting at `x` holds `x, x+1, …, x+k-1`. The reel can become long, so adding a clip must not rebuild the whole reel.
