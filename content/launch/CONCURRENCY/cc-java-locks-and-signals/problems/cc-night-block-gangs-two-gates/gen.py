import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, g, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = g if kind in ("full", "big", "faulty", "allfail") else rng.randint(1, g)
    row = []
    for i in range(n):
        if kind == "big":
            row.append(10**9)
        elif kind == "allfail":
            row.append(-1)
        elif kind == "calm":
            row.append(rng.randint(0, 50))
        elif kind == "zero":
            row.append(0)
        else:
            row.append(-1 if rng.random() < (0.5 if kind == "faulty" else 0.15) else rng.randint(0, 1000))
    print(n, *row)
