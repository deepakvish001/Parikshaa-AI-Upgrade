import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
print(k)
for i in range(k):
    m = {"full": 200, "one": 1}.get(kind, rng.randint(1, 8))
    lo, hi = {"full": (100, 100), "ones": (1, 1), "big": (50, 100)}.get(kind, (1, 20))
    print(m, *[rng.randint(lo, hi) for _ in range(m)])
