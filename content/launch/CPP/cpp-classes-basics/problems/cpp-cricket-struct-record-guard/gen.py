import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

limit, q, kind = A[1], A[2], A[3]
print(limit, q)
for _ in range(q):
    r, w = rng.randint(0, 6), rng.randint(0, 1)
    if kind == "bad" and rng.randint(1, 2) == 1:
        r = rng.choice([-100, -1, 7, 100])
    elif kind == "flag" and rng.randint(1, 2) == 1:
        w = rng.choice([-5, -1, 2, 5])
    elif kind == "wides":
        w = 1 if rng.randint(1, 4) > 1 else 0
    elif kind == "legal":
        w = 0
    elif kind == "mix" and rng.randint(1, 5) == 1:
        r, w = rng.randint(-3, 9), rng.randint(-1, 2)
    print(r, w)
