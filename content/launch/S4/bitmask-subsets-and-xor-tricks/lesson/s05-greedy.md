Bit b is worth 2^b. All the bits below it together are worth at most 1 + 2 + ... + 2^(b − 1) = 2^b − 1. That is less than 2^b. So **a number with bit b set beats every number that agrees with it above b and has bit b clear, whatever their lower bits are.** To make a number as large as possible, win the highest bit you can, then the next one, and never give up a higher bit to win lower ones.

That gives a greedy method for "make the AND (or some other bit result) as large as possible":

1. Start with `ans = 0`.
2. For b from the highest bit down to 0, try `cand = ans | (1 << b)`.
3. Ask: **is there a valid choice whose result contains every bit of cand?** If yes, set `ans = cand`. If no, leave bit b out for good.
4. At the end, ans is the best result.

The check in step 3 is the only part that changes from problem to problem. It must test the bits already won together with the new bit, `ans | (1 << b)`, never bit b alone. A choice that has bit b but loses a higher bit is worth less.

**Example: the largest AND of a stretch of at least L days.** A sensor sends a 6-bit status every day, 1 bit per check that passed. For a stretch of days, the AND keeps the checks that passed on every day of it. Which stretch of at least L days has the largest AND? The check for cand is easy: the AND of a stretch contains cand exactly when every value in it contains cand, that is `(v & cand) == cand`. So find the longest run of such values and compare it with L. That is O(n) per bit and O(30 · n) in all, for values below 2^30.

The program does this for 10 days, `45 61 29 63 60 46 31 62 47 13`, with L = 3. It tries 32 (run of 3, keep), 48 (run of 2, drop), 40 (keep), 44 (keep), 46 (drop) and 45 (drop). The answer is 44 = `101100`, from days 4 to 6: `63 & 60 & 46` = 44. Note bit 4: 48 failed, so bit 4 is left out, but bit 3 is still tried next, with ans = 32 and not 48. A loop over all stretches gives 44 too.

**Why does the check look only for "contains cand", not "equals cand"?** Because the final AND may have more bits. Those are found later, at lower b.

**What about OR?** The OR of a group only grows when you add a value. So the largest OR of any group is simply the OR of everything. The greedy is for the harder versions. For example, to make an OR as small as possible, go from the top and try to keep each bit at 0: allow a bit only when you cannot avoid it. The same counting argument makes that safe.

The same frame solves "the largest AND of k values you pick": keep bit b if at least k values contain `ans | (1 << b)`. The largest XOR of a pair also goes from the top bit, but its check needs a binary trie, which comes in a later stage.
