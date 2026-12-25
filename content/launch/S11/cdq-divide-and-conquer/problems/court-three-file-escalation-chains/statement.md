A court record room keeps `n` case files on a shelf in the order in which they were stamped. File `i` has a claim value `v_i` and a number of pages `p_i`.

The judge calls three files `i < j < k` (positions on the shelf) an **escalation chain** if both of these hold:

- the claim value strictly rises: `v_i < v_j < v_k`;
- the pages never fall: `p_i ≤ p_j ≤ p_k`.

**Count the escalation chains.** The three files need not stand next to each other.

Write the function `countChains(v, p)` (in Python and C: `count_chains`) that returns the count.
