The trick works for any running total that you can "undo". Change what you add, and you get a new tool.

**Prefix count.** Add 1 when a value has some property, and 0 when it does not. Then `cnt[r] - cnt[l-1]` counts the matches in `a[l..r]`. Example: the rain in mm on 10 days of the monsoon. A day is rainy if its rain is above 0. Now "how many rainy days from day 2 to day 7?" is 1 subtraction. The same trick counts even numbers, vowels in a string, or students who passed.

**Average.** The average of `a[l..r]` is `sum(l, r) / (r - l + 1)`. The sum comes from `pre`. The length is `r - l + 1`, not `r - l`.

**Prefix XOR.** XOR has a useful property: `x ^ x = 0`. So XOR undoes itself, just like a minus undoes a plus. Make `px[i] = px[i-1] ^ a[i]`. Then the XOR of `a[l..r]` is `px[r] ^ px[l-1]`. The part from 1 to `l-1` appears in both and cancels out.

**Prefix max and min.** You can store `best[i] = max(best[i-1], a[i])`. That answers "the largest value in `a[1..r]`", a range that starts at 1. But max has no undo. Say you know the max of days 1 to 9 and the max of days 1 to 4. You still do not know the max of days 5 to 9. So a prefix max cannot answer any range `l..r`. Range max needs other tools, a sparse table or a segment tree, in later stages.

The rule to remember: **subtraction works when the operation can be undone.** Sum (with minus), count and XOR can be undone. Max, min and GCD cannot.

**Worked example 2** counts the rainy days, takes a prefix XOR, and builds a prefix max of the rain.
