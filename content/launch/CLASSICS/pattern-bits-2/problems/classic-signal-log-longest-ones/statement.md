A railway cabin keeps its signal log as one number of exactly **32 bits**. Every bit stands for one round of checks: `1` means the signal worked, `0` means it failed. Bits that are zero on the left of the number are failed rounds too.

The station master may correct **at most one** bit from `0` to `1`.

**For each log, find the longest run of neighbouring `1` bits that the 32 bits can have after this correction.**

Write the function `longestRun(n)` (in Python and C: `longest_run`) that returns this length. The input holds several logs.
