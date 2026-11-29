The stack has a fixed size, set before your program starts. Typical values:

| Where | Usual stack size |
|---|---|
| Linux, main thread | 8 MB |
| Windows, main thread | 1 MB |
| A Java thread, by default | about 512 KB to 1 MB |

Some judges raise the limit, often up to the memory limit, but you cannot count on that everywhere. When the frames do not fit, the program crashes: a **Segmentation fault** or Runtime Error in C++, a `StackOverflowError` in Java. There is no polite message and no partial output you can trust.

Do the estimate. Say a simple recursive function uses about 100 bytes per frame. Then 1 MB holds about 10^4 frames and 8 MB about 8 · 10^4. So:

- **depth up to about 10^4** (a recursion on n ≤ 10^4, a balanced tree, a binary search) is safe almost everywhere;
- **depth 10^5 to 10^6** (a DFS on a long path, a recursion that goes 1 step at a time over n = 10^6) is risky: about 10 MB to 100 MB of stack.

Worked example 2 measures the depth with a counter and prints this estimate. It only goes 1000 calls deep, so it never comes near the limit.

If the depth can reach n and n is large, write the recursion as a loop, or keep your own explicit stack on the heap. Running the code in a thread with a bigger stack also works; stage S5 shows how, together with deep recursion in general.
