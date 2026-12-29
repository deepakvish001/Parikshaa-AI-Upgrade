After each change to an arrival plan, print the longest wait of any cadet.

- An instructor checks **at most one** cadet per minute, in the order cadets arrive.
- A cadet arriving in minute `t` can be checked in minute `t` itself, waiting `0` minutes. If checked in minute `s`, he waited `s − t` minutes.
- The plan starts empty and gets `q` changes. A change `t k` adds `k` cadets arriving in minute `t` (a negative `k` removes `−k` cadets of that minute).
- No minute ever gets a negative number of cadets.
- The instructor starts fresh for every version of the plan.

Write the function `longestWaits(q, t, k)` (in Python and C: `longest_waits`). **Print the longest wait after each change.**
