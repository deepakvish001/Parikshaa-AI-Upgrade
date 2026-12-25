import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = 4 if kind in ("small", "undo") else 100000
print(q)
for i in range(q):
    op = rng.choice([1, 1, 2, 3])
    if kind == "undo":
        op = rng.choice([1, 2, 3, 3])
    if kind == "fill":
        op = 1 if i < q // 2 else 2 + i % 2
    if kind == "unwind":
        op = 1 if i < q // 3 else 2 if i < 2 * q // 3 else 3
    if kind == "empty":
        op = rng.choice([1, 2, 2, 3])
    if i == q - 1:
        op = 2
    if op == 1:
        m = rng.randint(1, hi)
        if kind == "same":
            m = 5
        if kind == "down":
            m = 100000 - i
        if kind == "up":
            m = 1 + i
        print(1, m)
    else:
        print(op)
