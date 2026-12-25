import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
print(n, q)
for _ in range(q):
    r = rng.random()
    if kind == "pairs":
        op = 1 if r < 0.7 else (3 if r < 0.9 else 2)
    elif kind == "talk":
        op = 3 if r < 0.7 else (1 if r < 0.95 else 2)
    else:
        op = 1 if r < 0.45 else (2 if r < 0.65 else 3)
    hub = min(n, 4) if kind == "hub" else n
    i = rng.randint(1, hub)
    if op == 1:
        j = i if rng.random() < 0.1 else rng.randint(1, hub)
        print(1, i, j)
    else:
        print(op, i)
