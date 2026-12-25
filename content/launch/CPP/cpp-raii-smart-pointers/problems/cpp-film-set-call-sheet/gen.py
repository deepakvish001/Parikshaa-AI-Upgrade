import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
print(n, m, q)
W = {"mix": [3, 1, 4, 3, 2, 1, 2], "gone": [3, 3, 4, 2, 1, 1, 3], "hand": [3, 3, 3, 1, 4, 1, 2],
     "blank": [1, 1, 1, 2, 1, 1, 4], "full": [2, 0, 5, 1, 1, 1, 3], "again": [5, 2, 5, 3, 2, 1, 2]}[kind]
ops = ["in", "out", "note", "call", "take", "free", "stale"]
for i in range(q):
    op = rng.choices(ops, W)[0]
    if kind == "full" and i < min(n, q // 2):
        print("in", i + 1)
        continue
    r, k = rng.randint(1, n), rng.randint(1, m)
    if op in ("in", "out"):
        print(op, r)
    elif op == "note":
        print(op, k, r)
    elif op in ("call", "take"):
        print(op, k)
    else:
        print(op)
