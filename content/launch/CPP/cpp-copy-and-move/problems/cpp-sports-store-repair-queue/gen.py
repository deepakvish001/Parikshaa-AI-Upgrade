import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q = A[1], A[2]
print(q)
size = [0, 0]
for step in range(q):
    if kind in ("fill", "nets"):
        t = 1 if kind == "nets" else 0
        op = 1
    elif kind == "wrap":
        op = rng.choice([1, 2, 4, 4, 3]) if step > 4 else 1
        t = rng.randint(0, 1)
    elif kind == "fail":
        op = rng.choice([1, 2, 2, 3, 3, 4, 5, 5])
        t = rng.choice([0, 1, 1])
    elif kind == "drain":
        op = rng.choice([4, 4, 4, 1, 2])
        t = rng.randint(0, 1)
    else:
        op = rng.choice([1, 1, 2, 3, 4, 4, 5])
        t = rng.randint(0, 1)
    ident = 1000000 - step if kind in ("fill", "nets") else rng.randint(0, 9)
    if op == 5:
        print(5, rng.randint(1, 5))
    elif op in (1, 2):
        print(op, t, ident)
    else:
        print(op, t)
