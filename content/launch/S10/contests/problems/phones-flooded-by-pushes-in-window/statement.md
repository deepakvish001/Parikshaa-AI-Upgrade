For each part of a push notification log, count the phones that got too many pushes close together.

- The log has `n` entries in sending order. Entry `i` (numbered from `1`) says that at minute `times[i]` a push went to phone `phones[i]`. Times never decrease.
- A phone is **flooded** in part `l..r` if some `k` pushes to it, **all of them entries of that part**, were sent within `d` minutes: the last of the `k` minus the first is at most `d`.

There are `q` questions `l r`, each on its own. **For each, find how many different phones are flooded in entries `l..r`.**

Write the function `floodedPhones(n, k, d, times, phones, queries)` (in Python and C: `flooded_phones`) that returns the answers in the order of the questions. In the function the lists `times` and `phones` start at index `0`, while `l` and `r` still count entries from `1`.
