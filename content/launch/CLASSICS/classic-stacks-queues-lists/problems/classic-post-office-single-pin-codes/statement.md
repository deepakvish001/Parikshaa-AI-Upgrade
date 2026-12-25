At the post office, mail bags stand in a chain: each bag has a code and a link to the next bag. The chain is **sorted** by code, smallest first. A code that appears on two or more bags means there was a mix-up, and **all** bags with that code must go for checking.

**Remove from the linked list every code that appears more than once, so that only codes that appear exactly once stay, in the same order.** Do it by changing links, not by building a new list of values.

Write the function `keepSingles(head)` (in Python and C: `keep_singles`) that returns the new first node.
