import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, c, p, kind = A[1], A[2], A[3], A[4]
print(q)
held = 0
for i in range(q):
    if kind == "fill":
        op = 1
    elif kind == "dry":
        op = 3
    else:
        op = rng.choice([1, 1, 2, 3])
    if op == 2 and held == 0:
        op = 3
    if op == 1:
        held += 1
        print(1, rng.randint(1, 9 if kind == "same" else 1000))
    else:
        held = max(0, held - 1)
        print(op)
print(c, p)
print(*[rng.randint(1, 3 if kind == "same" else 1000) for _ in range(p)])
