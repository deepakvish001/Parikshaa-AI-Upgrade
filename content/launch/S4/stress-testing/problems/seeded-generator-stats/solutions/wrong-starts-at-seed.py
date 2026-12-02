import sys

# Off by one: uses x_0 (the seed itself) as the first value, so it reports x_0 .. x_(n-1)
# instead of x_1 .. x_n. In each sample the value from x_0 equals the value from x_n, so the
# stats come out the same, but on most inputs they do not.
n, A, C, x, lo, hi = map(int, sys.stdin.read().split())
M = 2147483647
width = hi - lo + 1
mn, mx, s = hi, lo, 0
for _ in range(n):
    v = lo + x % width
    mn = min(mn, v)
    mx = max(mx, v)
    s += v
    x = (A * x + C) % M
print(mn, mx, s)
