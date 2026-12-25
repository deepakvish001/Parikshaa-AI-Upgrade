import sys
n, s, k, c, m, f = map(int, sys.stdin.read().split())
if c >= k * s or m == 0:
    print(n * s)
else:
    best = None
    for x in (min(m, n // k), min(m, (n + k - 1) // k)):
        cost = x * c + max(0, n - x * k) * s + (f if x else 0)
        best = cost if best is None else min(best, cost)
    print(best)
