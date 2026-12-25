An election office has `n` bundles of slips in a row. Bundle `i` has `a_i` slips. A clerk packs them into bags. Every bag takes some neighbouring bundles (at least one, at most `L`), and every bundle goes into exactly one bag.

To count a bag, the clerk makes piles that all have the same size, and no pile mixes slips of two bundles. A bag is worth the largest pile size possible, which is the **greatest common divisor** of the slip numbers in it. Sealing a bag costs `C`.

**Find the largest possible total of (worth of the bag minus `C`) over all bags.** The answer may be negative.

Write the function `bestScore(n, L, C, a)` (in Python and C: `best_score`) that returns this total.
