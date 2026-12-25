A district has `n` post offices, joined by `n - 1` roads so that every office can be reached from every other. Road `j` joins offices `u_j` and `v_j` and is `w_j` metres long. The vans of office `i` drive at most `r_i` metres away from it.

Two different offices are **partners** if the road distance between them is not more than `r` of **both** of them.

**For every office, find the number of its partners.**

Write the function `mailPartners(n, r, edges)` (in Python and C: `mail_partners`). It returns `n` numbers: the partner count of offices `1, 2, ..., n`.
