At the Kanpur goods yard, parcel vans are joined into trains. There are `n` vans, numbered `1` to `n`. Van `i` carries `w[i]` grams of parcels. Its coupling holds the number of the van joined behind it, `nxt[i]`, or `0` if nothing is joined behind it.

The yard master, Mr. Tiwari, has `k` trains ready. For each train you know only its **first van**. The rest of the train is found by following the couplings until `0`.

**For each train, print how many vans it has and the total weight of its parcels.**

The vans are nodes kept in arrays: `w[i]` is the value of node `i`, and `nxt[i]` is its arrow, with `0` as null. You may walk the arrays, or build real nodes with pointers (C++) or references (Java).

Write the function `trainTotals(head, w, nxt)` (in Python and C: `train_totals`). It returns the number of vans and the total weight of the train that starts at van `head`.

Some facts to keep in mind:

- No van is in two trains, and no train loops. Spare vans that are in no train may still point into a train; they do not matter.
- A train can be a single van.
- A van carries up to `10^9` grams, and a train can have up to 30000 vans. The total can be far above `2^31 - 1`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
- Count the **vans**, not the couplings between them. A train of 3 vans has 2 couplings and the answer is 3.
