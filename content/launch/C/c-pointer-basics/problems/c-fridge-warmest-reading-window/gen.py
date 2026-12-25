import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
lo, hi = {"small": (-3, 3), "neg": (-9, -1), "same": (5, 5), "big": (-10**9, 10**9), "high": (10**9 - 2, 10**9), "low": (-10**9, -10**9 + 2)}.get(kind, (-10, 10))
print(n, q)
if kind == "up":
    print(*range(n))
else:
    print(*[rng.randint(lo, hi) for _ in range(n)])
for _ in range(q):
    if kind in ("high", "low"):
        print(1, n)
        continue
    a, b = rng.randint(1, n), rng.randint(1, n)
    print(min(a, b), max(a, b))
