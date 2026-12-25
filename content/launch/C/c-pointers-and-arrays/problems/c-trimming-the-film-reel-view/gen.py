import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 1000000000 if kind == "big" else 9
print(n, q)
print(*[1000000000 if kind == "big" else rng.randint(0, 9) for _ in range(n)])
size = n
for i in range(q):
    r = rng.randint(1, 10)
    if kind == "nest":
        r = 1
    if kind == "writes" and i > 1:
        r = 7
    if r <= 6:
        if kind == "nest":
            f, c = rng.choice([(1, n), (1, 1000000000), (2, n), (1, size)])
            if rng.randint(1, 100) > 3:
                f = 1
        elif kind == "big":
            f, c = rng.choice([(1, 1000000000), (2, 1000000000), (1000000000, 1000000000), (1, 0)])
        else:
            f = rng.randint(1, max(1, size + 1))
            c = rng.randint(0, size + 2)
        print(1, f, c)
        size = max(0, min(c, size - f + 1))
    elif r <= 8:
        print(2, rng.randint(1, n), rng.randint(0, top))
    else:
        print(3)
        size = n
