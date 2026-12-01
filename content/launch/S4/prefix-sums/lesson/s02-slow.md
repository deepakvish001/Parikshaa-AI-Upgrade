The direct way is easy to write. For each question `(l, r)`, run a loop from `l` to `r` and add.

```
for each query (l, r):
    s = 0
    for i = l to r: s = s + a[i]
    print s
```

1 query costs up to `n` additions. With `q` queries the total is up to `n` times `q` additions: **O(n·q)**.

Now put in contest numbers. Say `n` is 10^5 and `q` is 10^5. In the worst case every query asks for the whole array. That is 10^5 · 10^5 = 10^10 additions. A judge does about 10^8 simple steps in 1 second. So the loop needs about 100 seconds, and the time limit is 1 or 2 seconds.

| n | q | loop per query (n·q) | prefix (n + q) |
|---|---|---|---|
| 1000 | 1000 | 10^6 | 2000 |
| 10^5 | 10^5 | 10^10 | 2 · 10^5 |
| 2 · 10^5 | 2 · 10^5 | 4 · 10^10 | 4 · 10^5 |

Look at what the loop does wrong. Query (3, 9) and query (3, 10) both add days 3 to 9 from scratch. The same work is done again and again. The fix is to add each element only once, keep the running total, and reuse it.

That is the prefix array. It costs O(n) to build, once. Then each query costs O(1). The total is **O(n + q)**, which is about 2 · 10^5 steps for the case above, not 10^10.

> **Note:** Read the constraints before you code. If `n · q` is above about 10^8, a loop per query will not pass.
