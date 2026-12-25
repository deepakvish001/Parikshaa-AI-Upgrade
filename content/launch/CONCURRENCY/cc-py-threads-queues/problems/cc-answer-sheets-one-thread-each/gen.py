import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kmax, kind = A[1], A[2], A[3]
print(n)
for i in range(n):
    k = rng.randint(0, kmax)
    if kind == "full":
        k = kmax
    lo, hi = {"zero": (0, 0), "full": (100, 100), "low": (0, 2)}.get(kind, (0, 100))
    if kind == "rise":
        k, lo, hi = min(i + 1, 100), 100, 100
    print(k, *[rng.randint(lo, hi) for _ in range(k)])
