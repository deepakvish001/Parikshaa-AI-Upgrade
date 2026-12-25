import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, q, kind = A[1], A[2], A[3]
print(cap, q)
weights = {"fill": [6, 3, 1, 1], "urgent": [2, 7, 1, 1], "drain": [1, 1, 5, 5], "back": [9, 1, 0, 0]}.get(kind, [3, 3, 2, 2])
for i in range(q):
    w = 1 if kind == "back" else rng.randint(1, 2)
    op = rng.choices([1, 2, 3, 4], weights)[0]
    if op <= 2:
        print(w, op, 1000000 - i if kind == "urgent" else rng.randint(1, 9))
    else:
        print(w, op)
