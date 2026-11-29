The stack size is fixed before your program starts:

| Where | Usual stack size |
|---|---|
| Linux, main thread | 8 MB |
| Windows, main thread | 1 MB |
| A Java thread, by default | about 512 KB to 1 MB |

Some judges raise it, but you cannot count on that. When the frames do not fit, the program crashes: a **Segmentation fault** (Runtime Error) in C++, a `StackOverflowError` in Java.

Estimate it. Say a simple recursive function uses about 100 bytes per frame. Then 1 MB (1048576 bytes) holds about 10^4 frames and 8 MB about 8 · 10^4. So depth up to about 10^4 (a balanced tree, a binary search, a recursion on n ≤ 10^4) is safe almost everywhere, while depth 10^5 to 10^6 (a DFS on a long path, a recursion that steps through n = 10^6) needs about 9.5 MB to 95 MB: risky.

Worked example 2 measures the depth with a counter, only 1000 calls deep, and prints this estimate.

If the depth can reach a large n, write a loop, or keep your own stack on the heap. Running the code in a thread with a bigger stack also works; stage S5 shows how.
