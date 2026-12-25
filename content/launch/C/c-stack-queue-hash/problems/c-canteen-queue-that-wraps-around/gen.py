import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, m, kind = A[1], A[2], A[3]
print(cap, m)
w = {"back": [8, 0, 3], "front": [0, 8, 3], "fill": [6, 3, 1], "drain": [2, 2, 6]}.get(kind, [4, 3, 3])
for i in range(m):
    op = rng.choices([1, 2, 3], weights=w)[0]
    if kind == "turn":
        op = 1 if i % 2 == 0 else 3
    if op == 3:
        print(3)
    else:
        print(op, rng.randint(1, 3) if m < 50 else rng.randint(1, 10**9))
