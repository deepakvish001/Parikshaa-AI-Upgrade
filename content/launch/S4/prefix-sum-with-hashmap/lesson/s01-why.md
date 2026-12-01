You know 2 tools already. A **prefix sum** gives the total of any stretch with 1 subtraction. A **hash map** remembers what you have seen and answers "how many times?" in O(1) on average. This chapter joins them. Together they answer questions about stretches (subarrays) of an array in 1 pass, even when the values can be negative.

| what the question asks | what the map stores | what you look up at day r |
|---|---|---|
| how many stretches have total exactly k? | prefix → how many times seen | `pre - k` |
| what is the longest stretch with total k? | prefix → first index seen | `pre - k` |
| how many stretches have as many 0s as 1s? | prefix of ±1 → how many times | `pre` |
| how many stretches have a total divisible by k? | prefix mod k → how many times | the same remainder |
| what is the longest stretch with average exactly t? | prefix of `a - t` → first index | `pre` |

Checking every stretch is O(n²): about 2·10^10 steps for n = 2·10^5, far too slow. The prefix + map pass is n map steps.

These questions come up in real work. A shop wants the days on which its profit added up to a target. A team wants the longest run of matches with as many wins as losses. A sensor log wants a period whose readings average exactly the safe level.

At every day r, the pass asks one question: **which earlier prefix, taken away from today's prefix, leaves what I want?** The map holds the earlier prefixes, so the answer is 1 lookup.

> **Note:** The order is the same as in `hashing-patterns`: look up first, then add today's prefix. Here one more line matters, the starting entry for the empty prefix. Section 6 is all about it.
