import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = 1000 if kind == "big" else rng.randint(1, 4)
weights = {"ask": [1, 1, 1, 5], "leave": [2, 2, 4, 3], "list": [5, 1, 1, 3], "zero": [1, 4, 1, 3]}.get(kind, [2, 3, 2, 3])
print(q)
for _ in range(q):
    op = rng.choices(["list", "count", "leave", "ask"], weights)[0]
    bed = rng.randint(1, top)
    if op == "count":
        print(op, bed, 0 if kind == "zero" else rng.randint(0, 100))
    else:
        print(op, bed)
