**Split `n` bundles into bags and find the largest possible total of (worth of the bag minus `C`) over all bags.** The answer may be negative.

- Bundles stand in a row. Bundle `i` has `a_i` slips.
- Every bag takes some neighbouring bundles, at least one and at most `L`. Every bundle goes into exactly one bag.
- To count a bag, you make piles that all have the same size, and no pile mixes slips of two bundles.
- The worth of a bag is the largest pile size possible: the **greatest common divisor** (largest number dividing all of them) of its slip numbers.
- Sealing each bag costs `C`.

Write the function `bestScore(n, L, C, a)` (in Python and C: `best_score`) that returns the largest total.
