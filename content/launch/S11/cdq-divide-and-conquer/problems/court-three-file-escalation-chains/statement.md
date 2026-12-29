`n` case files are kept on a shelf in stamping order. File `i` has a claim value `v_i` and a number of pages `p_i`.

Three files `i < j < k` (positions on the shelf) form an **escalation chain** if both of these hold:

- the claim value strictly rises: `v_i < v_j < v_k`;
- the pages never fall: `p_i ≤ p_j ≤ p_k`.

**Count the escalation chains.** The three files need not stand next to each other.

Write the function `countChains(v, p)` (in Python and C: `count_chains`) that returns the count.
