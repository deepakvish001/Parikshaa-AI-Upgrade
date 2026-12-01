Start with the simplest correct answer: try every pair `(i, j)` with `i < j`.

```text
for i = 0 to n-1:
    for j = i+1 to n-1:
        if a[i] + a[j] == target: return (i, j)
return "no pair"
```

There are n(n-1)/2 pairs. For Kabir's 10 books that is 45. On his voucher of 515, the brute force finds 240 + 275 after 31 checks. On a voucher of 505 there is no pair, so it checks all 45.

The code is correct, but it wastes a gift: the list is **sorted**, and the brute force never uses that.

Here is the key observation. Look at the cheapest book and the costliest book together. Say their sum is less than the target. The costliest book is the biggest partner the cheapest book can ever get. So the cheapest book cannot reach the target with **any** book. We can drop it.

Now say the sum is more than the target. The cheapest book is the smallest partner the costliest book can get. So the costliest book is too expensive with **every** book. We can drop it.

1 check, and 1 book is gone for good. That small fact turns O(n^2) into O(n).

> **Note:** Write the brute force first even when you know a faster way. It gives you a checker for random tests.
