import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = rng.randint(1, n)
if kind == "half":
    m = max(1, n // 2)
if kind == "big":
    m = max(1, n - rng.randint(0, 3))
low = (m - 1) * m // 2 + n
high = (m - 1) * (2 * n - m) // 2 + n
if kind in ("inside", "half", "big"):
    k = rng.randint(low, high)
elif kind == "low":
    k = low
elif kind == "high":
    k = high
elif kind == "under":
    k = max(1, low - 1)
elif kind == "over":
    k = high + 1
elif kind == "nearhigh":
    m = max(1, n // 2)
    k = (m - 1) * (2 * n - m) // 2 + n - rng.randint(0, 3)
elif kind == "one":
    m = 1
    k = n + rng.randint(0, 1)
elif kind == "all":
    m = n
    k = n * (n + 1) // 2 - rng.randint(0, 1)
else:
    k = rng.randint(1, n * (n + 1) // 2 + 2)
print(n, m, max(1, k))
