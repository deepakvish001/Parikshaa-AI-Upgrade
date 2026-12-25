import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
w = {"push": [8, 1, 1], "pop": [3, 6, 1], "move": [3, 1, 6]}.get(kind, [4, 3, 3])
for i in range(q):
    op = rng.choices([1, 2, 3], weights=w)[0]
    if kind == "pour":
        op = 1 if i < q // 2 else 3
    p = 1 if kind in ("one", "pour") else rng.randint(1, 2)
    if kind == "one" and op == 3:
        p = rng.randint(1, 2)
    if op == 1:
        print(1, p, rng.randint(-2, 2) if kind == "small" else rng.randint(-10**9, 10**9))
    else:
        print(op, p)
