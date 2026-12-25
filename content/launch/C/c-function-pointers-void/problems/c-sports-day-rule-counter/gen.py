import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
hi = {"tiny": 4, "zero": 0, "big": 10000}.get(kind, 12)
a = [rng.randint(0, hi) for _ in range(n)]
if kind == "same":
    a = [rng.randint(1, 9)] * n
if kind == "runs":
    a = sorted(rng.randint(0, 3) for _ in range(n))
print(n, q)
print(*a)
for _ in range(q):
    k = rng.randint(1, 4)
    x = rng.choice(a) if rng.randint(0, 1) else rng.randint(1, max(hi, 1))
    print(k, max(x, 1))
