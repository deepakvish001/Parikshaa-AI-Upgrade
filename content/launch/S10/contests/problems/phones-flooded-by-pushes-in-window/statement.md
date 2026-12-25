A startup has a log of `n` push notifications in the order they were sent. Entry `i` (numbered from `1`) says that at minute `times[i]` a push went to phone `phones[i]`. The times never decrease along the log.

A phone is **flooded** in the part `l..r` of the log if some `k` pushes to that phone, **all of them entries of that part**, were sent within `d` minutes: the last of the `k` minus the first is at most `d`.

There are `q` questions, each a pair `l r`. **For each question, find how many different phones are flooded in entries `l..r`.** Each question is on its own.

Write the function `floodedPhones(n, k, d, times, phones, queries)` (in Python and C: `flooded_phones`) that returns the answers in the order of the questions. In the function the lists `times` and `phones` start at index `0`, while `l` and `r` still count entries from `1`.
