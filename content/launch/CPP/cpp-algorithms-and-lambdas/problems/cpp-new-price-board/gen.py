import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "big":
    p = 100
    old = [rng.randint(900000, 1000000) for _ in range(n)]
    ch = [rng.randint(900000, 1000000) for _ in range(n)]
elif kind == "drop":
    p = rng.randint(1, 100)
    old = [rng.randint(1, 10) for _ in range(n)]
    ch = [-v + rng.randint(-2, 2) for v in old]
else:
    p = rng.choice([0, 1, 5, 18, 50, 99, 100])
    r = 1000000 if kind == "wide" else 20
    old = [rng.randint(1, r) for _ in range(n)]
    ch = [rng.randint(-r, r) for _ in range(n)]
print(n, p)
print(*old)
print(*ch)
