import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]
print(n, q)
for _ in range(n):
    p = 1000 if kind == "big" else rng.randint(1, top)
    print(p, p if kind == "big" else rng.randint(0, p))
for _ in range(q):
    t = {"mend": 1, "trial": 2, "ask": 3}.get(kind, rng.randint(1, 3))
    a = rng.randint(1, n)
    b = rng.randint(1, n) if t == 3 else (0 if kind == "zero" else rng.randint(0, top))
    print(t, a, b)
