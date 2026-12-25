import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
for i in range(m):
    if kind == "add":
        a, b = 1, rng.randint(0, 10)
    elif kind == "zero":
        a, b = 0 if rng.randint(1, 5) == 1 else rng.randint(1, 4), rng.randint(0, 9)
    elif kind == "big":
        a, b = rng.randint(9000, 10000), rng.randint(9000, 10000)
    else:
        a, b = rng.randint(0, 5), rng.randint(0, 9)
    print(a, b)
hi = 1000000 if kind == "big" else 20
print(*[rng.randint(0, hi) for _ in range(q)])
