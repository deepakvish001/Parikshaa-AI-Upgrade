There are `n` libraries and `m` two-way links; link `j` joins `u` and `v` and costs `w`. Library `i` has subject `subject[i]` and language `language[i]`. **For each of the `q` limits `t`, count the unordered pairs of partner libraries that can reach each other.**

- Two different libraries are **partners** if they have the same subject, or the same language, or both.
- With limit `t`, only links with `w ≤ t` can be used, any number of them.
- A pair that shares both the subject and the language is still one pair.

Write the function `partnerPairs(n, m, q, subject, language, links, limit)` (in Python and C: `partner_pairs`) that gives one count for every limit, in the order given.
