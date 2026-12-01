Now the question changes: **what is the longest stretch with total k?** We still look up `pre - k`. But now the map keeps the **index** of a prefix, not a count.

If the prefix `pre - k` appeared at index j, the stretch j+1..r has total k, and its length is `r - j`. To make it long, we want j as small as possible. So the map keeps the **first** index where each prefix appeared, and never overwrites it.

```text
first = {0: -1}        # the empty prefix ends just before index 0
pre = 0, best = 0
for r = 0 .. n-1:
    pre += a[r]
    if pre - k in first:
        best = max(best, r - first[pre - k])
    if pre not in first:
        first[pre] = r          # keep the FIRST index only
```

If you write `first[pre] = r` every time, the map keeps the **last** index. That gives the shortest stretch ending at r, not the longest. It is a real way to answer "shortest", but a bug for "longest".

**Worked example 2.** A hostel mess in Dehradun asks students to rate dinner from 1 to 5. The ratings for 12 days are `2 5 3 4 5 4 3 5 4 1 5 4`. **What is the longest stretch of days whose average rating is exactly 4?**

An average of 4 over L days means a total of 4·L. Subtract 4 from every day: `-2 1 -1 0 1 0 -1 1 0 -3 1 0`. Now the question is "the longest stretch with total 0", and k = 0 means we look up `pre` itself.

The prefixes are `-2 -1 -2 -2 -1 -1 -2 -1 -1 -4 -3 -3`. The prefix -1 first appears at day 2 and last appears at day 9. So days 3 to 9 total 0: their ratings `3 4 5 4 3 5 4` add up to 28, which is 4·7. The answer is 7 days.

The program also runs the overwriting version. It reports days 3 to 5, length 3: it kept the latest index of each prefix and lost the early start. A brute force over all 78 stretches agrees with 7.

> **Note:** For "longest", the check `r - first[pre - k]` runs before you store `pre`. With k = 0, storing first would give the stretch of length 0 that ends where it starts.
