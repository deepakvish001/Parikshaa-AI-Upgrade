There are `n` parcel vans numbered `1` to `n`; van `i` carries `w[i]` grams and is followed by van `nxt[i]`, or `0` if nothing is behind it. You get the **first van** of `k` trains.

**For each train, print how many vans it has and the total weight of its parcels.**

The vans are nodes in arrays: `w[i]` is the value of node `i`, `nxt[i]` its arrow, `0` as null. You may walk the arrays or build real nodes.

Write the function `trainTotals(head, w, nxt)` (in Python and C: `train_totals`) that returns the number of vans and the total weight of the train starting at `head`.

- No van is in two trains, and no train loops. Spare vans may point into a train; they do not matter.
- A train can be a single van.
- A van carries up to `10^9` grams and a train up to 30000 vans, so the total can pass `2^31 - 1`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
- Count **vans**, not couplings: 3 vans have 2 couplings, and the answer is 3.
