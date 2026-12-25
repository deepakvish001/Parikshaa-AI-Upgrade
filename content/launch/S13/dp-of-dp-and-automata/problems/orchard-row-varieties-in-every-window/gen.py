import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, k, kind = A[1], A[2], A[3], A[4]
if n <= 8:
    n, w, k = rng.randint(max(1, n - 3), n), rng.randint(max(1, w - 3), w), rng.randint(max(1, k - 2), k)
t = rng.randint(1, w)
if kind == "all":
    t = w
elif kind == "one":
    t = 1
elif kind == "two":
    t = min(2, w)
elif kind == "half":
    t = (w + 1) // 2
elif kind == "almost":
    t = max(1, w - 1)
elif kind == "tight":
    t = min(w, k)
elif kind == "short":
    n = max(1, w - 1)
elif kind == "none":
    k = max(1, min(k, t - 1))
print(n, w, t, k)
