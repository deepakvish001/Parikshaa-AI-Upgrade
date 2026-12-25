import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    close = {"days": 50, "mix": 20, "big": 5, "bad": 15, "open": 0, "closed": 100}[kind]
    if rng.randint(1, 100) <= close:
        print(2)
    else:
        bad = 50 if kind == "bad" else 15
        p = rng.randint(-5, 0) if rng.randint(1, 100) <= bad else rng.randint(1, 100 if kind in ("big", "open") else 4)
        print(1, p)
