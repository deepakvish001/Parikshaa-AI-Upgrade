import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, q, kind = A[1], A[2], A[3]
print(cap, q)
w = {"push": [8, 1, 1], "pop": [3, 6, 1], "peek": [3, 1, 6]}.get(kind, [4, 3, 3])
for i in range(q):
    op = rng.choices([1, 2, 3], weights=w)[0]
    if kind == "fill":
        op = 1 if i < q * 2 // 3 else 2
    if op == 1:
        print(1, rng.choice([-1, 0, 1, 2]) if kind == "small" else rng.randint(-10**9, 10**9))
    else:
        print(op)
