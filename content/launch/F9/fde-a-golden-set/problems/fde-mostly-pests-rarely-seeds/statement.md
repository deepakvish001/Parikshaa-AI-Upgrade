Choose a test set from real calls so that every kind of call is in it, and the calls are spread over the time.

An advice line for farmers took the first 60 calls of July as its test set. Not one was about seeds, and later the helper gave a wrong answer about seeds.

**Write `choose(calls, places, least)`.** Each call is a dict with `id`, `at` (its time, such as `"2026-07-01T09:10"`) and `kind`. `places` is the size of the new set.

**First decide how many places each kind gets:**

1. Every kind that occurs gets `least` places, or as many as it has calls when it has fewer.
2. The places that are left go out **one at a time**, each to the kind with the largest `calls / (places + 1)`: its number of calls over one more than the places it has now. If kinds are equal, the first name in alphabetical order gets it.
3. A kind that has a place for each of its calls gets no more. Stop when no place is left or every call is chosen.

**Then choose the calls of each kind.** Sort them by `at`, equal times by `id`. When the kind has `c` calls and `p` places, take the calls at the positions `(2 * i + 1) * c // (2 * p)` for `i` from `0` to `p - 1`, counted from `0`.

**Return** a dict from each kind to the list of its chosen ids in order of time. A kind without a place has an empty list.
