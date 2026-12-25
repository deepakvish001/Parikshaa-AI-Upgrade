import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = {"same": 1, "small": 5, "big": 1000000}.get(kind, 20)
print(q)
for i in range(q):
    r = rng.randint(1, 100)
    if kind == "bulk":
        r = 0 if i < q - 2 else 100
    add = 70 if kind != "removes" else 45
    if r <= add:
        print(1, 1000000 if kind == "big" else rng.randint(1, top))
    elif r <= add + (100 - add) // 2:
        print(2, 1000000 if kind == "big" and rng.randint(1, 4) == 1 else rng.randint(1, min(top, 20)))
    else:
        print(3, rng.randint(1, 3) if kind == "big" else rng.randint(1, top + 1))
