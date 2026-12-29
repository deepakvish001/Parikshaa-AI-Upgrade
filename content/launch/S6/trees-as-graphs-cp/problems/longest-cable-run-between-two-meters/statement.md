Find the longest route in a tree that starts at a meter box and ends at another meter box.

- There are `n` joints joined by `n - 1` cables, each with a length in metres.
- A meter box is fitted at `k` of the joints.
- The two ends must be **two different meter boxes**. Joints without a meter cannot be an end, but the route may pass through them.

**Return the length of that longest route in metres.**

Write the function `longestRun(n, meters, u, v, w)` (in Python and C: `longest_run`) that returns this length.
