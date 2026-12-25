At the police academy, one instructor checks boots. In each minute he checks **at most one** cadet, and cadets are checked in the order they arrive. A cadet who arrives in minute `t` can be checked in minute `t` itself; then he waited `0` minutes. If he is checked in minute `s`, he waited `s − t` minutes.

The arrival plan starts empty and gets `q` changes. A change `t k` adds `k` cadets who arrive in minute `t` (if `k` is negative, it removes `−k` cadets of that minute). No minute ever gets a negative number of cadets. The instructor starts fresh for every version of the plan.

**After each change, print the longest wait of any cadet in the current plan.**

Write the function `longestWaits(q, t, k)` (in Python and C: `longest_waits`).
