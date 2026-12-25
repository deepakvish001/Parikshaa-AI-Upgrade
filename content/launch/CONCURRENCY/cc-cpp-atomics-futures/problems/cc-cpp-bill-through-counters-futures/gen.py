import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    k = 8 if kind in ("long", "clean", "late") else rng.randint(1, 8)
    big = kind in ("long", "clean", "late")
    print(rng.randint(0, 10**12 if big else 20), k)
    row = []
    for j in range(k):
        v = rng.randint(-10**9, 10**9) if big else rng.randint(-5, 9)
        if kind == "clean":
            c = 0
        elif kind == "late":
            c = rng.randint(1, 4) if j == k - 1 else 0
        elif kind in ("stock", "int", "arg", "run"):
            c = {"stock": 1, "run": 2, "arg": 3, "int": 4}[kind] if rng.randint(1, 3) == 1 else 0
        else:
            c = rng.choice([0, 0, 0, 0, 0, 1, 2, 3, 4])
        row += [c, v]
    print(*row)
