import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10 if kind in ("small", "self", "poor") else 1000
print(n, q)
print(*[1000 if kind == "rich" else 0 if kind == "poor" else rng.randint(0, top) for _ in range(n)])
for _ in range(q):
    k = {"self": 3, "ask": 2, "rich": rng.choice([1, 3])}.get(kind, rng.randint(1, 3))
    i = rng.randint(1, n)
    x = rng.randint(0, 3 if kind != "poor" else 1)
    if kind in ("mix",):
        x = rng.randint(0, 200)
    if k == 3:
        print(k, i, x, i if kind == "self" else rng.randint(1, n))
    else:
        print(k, i, x)
