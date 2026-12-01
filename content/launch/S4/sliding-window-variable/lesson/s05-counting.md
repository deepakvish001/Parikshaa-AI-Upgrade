Some questions ask "how many stretches?" instead of "which is the longest?". The window counts them too.

Take the rule "at most k AC coaches". For each `r`, after the shrink, `a[l .. r]` is the longest good stretch that ends at `r`. Every shorter stretch that ends at `r` sits inside it, so it is good too. Those are the starts `l` to `r`: **`r - l + 1`** good stretches. Add `r - l + 1` for every `r`, and you get atMost(k).

"Exactly k" is not monotone. A good window can turn bad when it grows (too many) and when it shrinks (too few). So count twice:

**exactly(k) = atMost(k) - atMost(k - 1)**

Every stretch with at most k has either exactly k or at most k - 1. Take away the 2nd group, and the 1st is left.

A train has 9 coaches: `0 1 0 0 1 1 0 1 0`, where 1 is an AC coach and 0 is a sleeper. A wedding party wants a block of coaches side by side with exactly k AC coaches. **Worked example 3** finds atMost(2) = 31 and atMost(1) = 21, so exactly 2 gives 10 blocks. For k = 1, it is 21 - 6 = 15. A brute force over all 45 blocks agrees.

For k = 0, the formula needs atMost(-1). No block has fewer than 0 AC coaches, so atMost(-1) = 0.

> **Note:** For n = 10^5 there are about 5·10^9 stretches, past 2^31 - 1. Keep the count in `long long` or `long`.
