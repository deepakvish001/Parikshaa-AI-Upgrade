An underground network has `n` joints joined by `n - 1` cables, each with a length in metres. A meter box is fitted at `k` of the joints.

An engineer tests the signal between **two different meter boxes** along the cable route between them. The hardest test is the longest one. Joints without a meter cannot be an end of a test, but the route may pass through them.

**Find the length of the longest route that starts at a meter box and ends at another meter box.**

Write the function `longestRun(n, meters, u, v, w)` (in Python and C: `longest_run`) that returns this length in metres.
