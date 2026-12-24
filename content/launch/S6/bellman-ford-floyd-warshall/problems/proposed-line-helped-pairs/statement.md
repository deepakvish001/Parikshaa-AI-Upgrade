An electricity board has `n` substations joined by `m` two-way power lines, each with a loss. The loss between two substations is the smallest sum of losses over any chain of lines that joins them.

The board has `q` proposals. A proposal `a b w` means one new two-way line between `a` and `b` with loss `w`. **For each proposal, count the unordered pairs of substations that would gain from it**: their loss becomes strictly smaller, or they are not joined today and would become joined. Each proposal is judged alone, on the grid as it is today.

Write the function `helpedPairs(n, lines, proposals)` (in Python and C: `helped_pairs`) that returns one count per proposal.
