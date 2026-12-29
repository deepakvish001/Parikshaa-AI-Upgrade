An advice line for farmers wants a test set of 60 real calls. The first set was simply the first 60 calls of July: 52 about pests, all from the same three days, and not one about seeds. In October the helper gave a wrong answer about seeds, and nobody had seen it coming.

**Write `choose(calls, places, least)`.** Each call is a dict with `id`, `at` (its time, such as `"2026-07-01T09:10"`) and `kind`. `places` is the size of the new set. First decide how many places each kind gets:

1. Every kind that occurs gets `least` places, or as many as it has calls when it has fewer.
2. The places that are left go out **one at a time**. The next one goes to the kind with the largest value of `calls / (places + 1)`, its number of calls over one more than the places it has now. If kinds are equal, the first name in alphabetical order gets it. A kind that already has a place for each of its calls gets no more. Stop when no place is left or every call is chosen.

Then choose the calls **spread over the time**. Sort the calls of a kind by `at`, equal times by `id`. When the kind has `c` calls and `p` places, take the calls at the positions `(2 * i + 1) * c // (2 * p)` for `i` from `0` to `p - 1`, counted from `0`. These are the middles of `p` equal parts.

Return a dict from each kind to the list of its chosen ids in order of time. A kind without a place has an empty list.
