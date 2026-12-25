import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
per = max(1, min(top, 3000 // t))
print(t)
for _ in range(t):
    n = per if kind in ("big", "flat", "distinct", "pairs") else rng.randint(1, per)
    print(n)
    if kind == "flat":
        v = [rng.randint(0, 100000)] * n
    elif kind == "distinct":
        v = rng.sample(range(100001), n)
    elif kind == "pairs":
        v = [rng.randint(0, 3) * 100 for _ in range(n)]
    else:
        v = [rng.randint(0, 100000 if kind == "big" else 4) for _ in range(n)]
    print(*v)
