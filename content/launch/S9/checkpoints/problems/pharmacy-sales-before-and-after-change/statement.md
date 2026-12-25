A hospital pharmacy writes down the code of every medicine it gives out, in order: `n` codes in all. The chief pharmacist wants to choose a good moment for the handover between two pharmacists.

A moment is a gap in the list that has at least `w` entries before it and at least `w` entries after it. At a moment, look at the `w` entries just before it and the `w` entries just after it. The **difference** of the moment is the smallest number of entries in the later block that you would have to rewrite so that both blocks hold every code **the same number of times**. The order inside a block does not matter.

**Find the smallest difference over all moments, and how many moments have it.**

Write the function `calmest(n, w, a)` that returns these two numbers.
