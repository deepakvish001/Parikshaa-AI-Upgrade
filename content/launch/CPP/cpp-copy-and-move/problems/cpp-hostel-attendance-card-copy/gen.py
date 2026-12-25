import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
top = 1000 if kind == "big" else 9
print(*[1000 if kind == "big" else rng.randint(0, top) for _ in range(n)])
for _ in range(q):
    r = rng.randint(1, 100)
    i = rng.randint(1, 5)
    p = n if kind == "last" else rng.randint(1, n)
    w = 70 if kind == "copies" else 30
    if r <= 40:
        print(1, i, p, rng.randint(0, top))
    elif r <= 40 + w // 2 + (10 if kind == "copies" else 0):
        print(2, i, i if kind == "self" else rng.randint(1, 5))
    else:
        print(3, i, p)
