import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, kind = A[1], A[2], A[3], A[4]
print(r, c, q)
for _ in range(r):
    print(*[{"zero": 0, "max": 1000}.get(kind, rng.randint(0, 9) if kind == "small" else rng.randint(0, 1000)) for _ in range(c)])
for _ in range(q):
    k = rng.randint(1, 4)
    if k == 1:
        print(1, rng.randrange(r), rng.randrange(c), 1000 if kind == "max" else rng.randint(0, 1000))
    elif k == 2:
        print(2, rng.randrange(r))
    elif k == 3:
        print(3, rng.randrange(c))
    else:
        print(4, rng.randrange(r * c))
