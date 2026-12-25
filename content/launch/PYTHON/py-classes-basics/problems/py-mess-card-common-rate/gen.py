import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
hi = {"small": 3, "big": 1000}.get(kind, 100)
print(n, q)
for _ in range(n):
    print("".join(rng.choice("abcde") for _ in range(rng.randint(1, 4))))
for _ in range(q):
    if kind == "big":
        op = rng.choice("EEEEEEEERB")
    else:
        op = rng.choice("EEEROODBB")
    i = rng.randint(1, n)
    x = 1000 if kind == "big" else rng.randint(0, hi)
    if op == "R":
        print("R", x)
    elif op == "O":
        print("O", i, x)
    else:
        print(op, i)
