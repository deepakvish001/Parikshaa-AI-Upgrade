import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = 5 if kind in ("small", "ties") else 1000000
print(q)
for i in range(q):
    g = 1 if kind == "one" else rng.randint(1, 2)
    if kind == "down" or kind == "up":
        op = 1 if i < q // 2 else rng.choice([2, 2, 3])
    elif kind == "empty":
        op = rng.choice([2, 2, 3, 1])
    else:
        op = rng.choice([1, 1, 2, 3])
    if i == q - 1:
        op = 3
    if op == 1:
        t = i if kind == "up" else 1000000 - i if kind == "down" else 7 if kind == "ties" and rng.randint(0, 1) else rng.randint(0, hi)
        print(1, g, t)
    else:
        print(op, g)
