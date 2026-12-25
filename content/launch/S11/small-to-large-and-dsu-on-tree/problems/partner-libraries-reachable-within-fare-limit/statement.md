A district has `n` libraries and `m` courier links. Link `j` joins libraries `u` and `v` in both directions and costs `w` rupees per use. Library `i` has one special subject `subject[i]` and one catalogue language `language[i]`.

Two different libraries are **partners** if they have the same subject, or the same language, or both.

A reader's pass with limit `t` lets books travel only on links with `w ≤ t`. A book may use any number of such links.

**For each of the `q` limits, count the unordered pairs of partner libraries that can reach each other.** A pair that shares both the subject and the language is still one pair.

Write the function `partnerPairs(n, m, q, subject, language, links, limit)` (in Python and C: `partner_pairs`) that gives one count for every limit, in the order given.
