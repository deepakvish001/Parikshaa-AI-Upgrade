import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def least(d):
    q, z = divmod(d, n - d)
    return z * (q + 1) * (q + 2) // 2 + (n - d - z) * q * (q + 1) // 2


d = rng.randint(0, n - 1)
if kind == "few":
    d = rng.randint(0, max(1, n // 50))
elif kind == "many":
    d = n - 1 - rng.randint(0, max(1, n // 50))
elif kind == "half" or kind == "halfhigh":
    d = (n - 1) // 2 + rng.randint(0, 1)
d = max(0, min(n - 1, d))
lo, hi = least(d), n * (n - 1) // 2 - least(n - 1 - d)
k = rng.randint(lo, hi)
if kind == "low":
    k = lo + min(hi - lo, rng.randint(0, 2))
elif kind == "high":
    k = hi - min(hi - lo, rng.randint(0, 2))
elif kind == "below":
    k = max(0, lo - 1)
elif kind == "above":
    k = min(n * (n - 1) // 2, hi + 1)
elif kind == "halfhigh":
    k = hi - (hi - lo) // 5
elif kind == "wild":
    k = rng.randint(0, n * (n - 1) // 2)
print(n, d, k)
