import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    if kind == "tiny":
        print(*(rng.randint(-6, 6) for _ in range(4)))
    elif kind == "axis":
        x, y, z = (rng.randint(-8, 8) for _ in range(3))
        print(*rng.choice([(x, y, z, y), (x, y, x, z)]))
    elif kind == "multiple":
        x, y = rng.randint(-5, 5), rng.randint(-5, 5)
        u, v, k = rng.randint(-3, 3), rng.randint(-3, 3), rng.randint(0, 6)
        print(x, y, x + k * u, y + k * v)
    elif kind == "point":
        x, y = rng.randint(-9, 9), rng.randint(-9, 9)
        print(*rng.choice([(x, y, x, y), (x, y, x + 1, y + 1)]))
    elif kind == "wide":
        print(*(rng.randint(-10**9, 10**9) for _ in range(4)))
    elif kind == "long":
        e = 10**9 - rng.randint(0, 3)
        o = 10**9 - rng.randint(0, 3)
        print(*rng.choice([(-e, -o, e, o), (-e, o, e, o), (e, -o, e, o), (-e, e, o, -o)]))
    else:
        k = rng.randint(1, 10**5)
        u, v = rng.randint(-10**4, 10**4), rng.randint(-10**4, 10**4)
        x, y = rng.randint(-100, 100), rng.randint(-100, 100)
        u = max(-10**9 // k + 1, min(u, 10**9 // k - 1))
        v = max(-10**9 // k + 1, min(v, 10**9 // k - 1))
        print(x, y, x + k * u, y + k * v)
