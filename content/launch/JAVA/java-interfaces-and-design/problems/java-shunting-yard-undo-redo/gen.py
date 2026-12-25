import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
big = q > 100
for i in range(q):
    op = rng.choice([1, 1, 1, 2, 3, 4, 4, 5])
    if kind == "empty":
        op = rng.choice([1, 2, 2, 3, 4, 5, 5])
    if kind == "redo":
        op = rng.choice([1, 2, 4, 4, 4, 5, 5, 5])
    if kind == "turns":
        op = rng.choice([1, 1, 3, 3, 3, 4, 5])
    if kind == "build":
        op = 1 if i < q // 2 else (4 if i % 2 == 0 else 5)
    if op == 1:
        print(1, rng.randint(1, 999 if big else 9))
    else:
        print(op)
