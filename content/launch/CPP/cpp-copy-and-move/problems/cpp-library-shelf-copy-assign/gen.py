import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
for s in range(m):
    c = 50 if kind == "full" else 1 if kind == "single" else rng.randint(1, 5)
    print(c, *[rng.randint(1, 100000 if kind == "full" else 9) for _ in range(c)])
for _ in range(q):
    r = rng.randint(1, 100)
    i, j, k = (rng.randint(1, m) for _ in range(3))
    if kind == "self":
        j = k = i
    p, v = rng.randint(0, 1000), rng.randint(0, 100000)
    if r <= 30:
        print(1, i, j)
    elif r <= 45:
        print(2, i, j, k)
    elif r <= 70:
        print(3, i, j, p, v)
    else:
        print(4, i, p, v)
