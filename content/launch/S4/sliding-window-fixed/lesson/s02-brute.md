Start with the plain idea. For each start `s` from 0 to n - k, add `a[s]` to `a[s + k - 1]`.

```text
best = -infinity
for s = 0 to n - k:
    sum = 0
    for j = s to s + k - 1:
        sum = sum + a[j]
    best = max(best, sum)
```

The outer loop runs n - k + 1 times. The inner loop runs k times. So the cost is about (n - k + 1) · k additions. That is **O(nk)**.

When is this too slow? Take n = 2·10^5 and k = 10^5. Then there are about 10^5 windows, each with 10^5 additions: 10^10 steps. A judge allows about 10^8 to 10^9 simple steps per second. So this fails badly.

Now look at what the work repeats. Ravi's windows for days 1 to 4 and days 2 to 5 share days 2, 3 and 4. The slow way adds those 3 days twice. Almost all the work is a repeat.

> **Note:** If k is tiny (say 3) or n is small, the slow way is fine. It is also a good brute force to test the fast one against.
