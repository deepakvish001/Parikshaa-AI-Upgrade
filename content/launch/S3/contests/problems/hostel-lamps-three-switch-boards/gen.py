import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
top = 10**12
m = 10**6
for _ in range(q):
    if kind == "tiny":
        row = (rng.randint(1, 30), rng.randint(1, 6), rng.randint(1, 6), rng.randint(1, 6))
    elif kind == "small":
        row = (rng.randint(1, 2000), rng.randint(1, 30), rng.randint(1, 30), rng.randint(1, 30))
    elif kind == "shared":
        row = (rng.randint(1, 3000), rng.choice([4, 6, 8, 12]), rng.choice([4, 6, 9, 18]), rng.choice([6, 8, 10, 12]))
    elif kind == "chain":
        x = rng.randint(1, 5); y = x * rng.randint(1, 4); z = y * rng.randint(1, 4)
        row = (rng.randint(1, 3000), *rng.sample([x, y, z], 3))
    elif kind == "equal":
        x = rng.randint(1, 9)
        row = (rng.randint(1, 500), x, rng.choice([x, 2 * x, 1]), rng.choice([x, x, 3 * x]))
    elif kind == "big":
        row = (rng.randint(1, top), rng.randint(1, m), rng.randint(1, m), rng.randint(1, m))
    elif kind == "dense":
        row = (top - rng.randint(0, 1000), rng.randint(1, 4), rng.randint(1, 9), rng.randint(1, 6))
    elif kind == "coprime":
        row = (top, *rng.sample([999983, 999979, 999961, 999959], 3))
    elif kind == "common":
        g = rng.choice([1000, 500000, 250000])
        row = (rng.randint(top // 2, top), g * rng.randint(1, m // g), g * rng.randint(1, m // g), g * rng.randint(1, m // g))
    else:
        row = (top, rng.choice([1, 2, m]), rng.choice([1, m, 999999]), rng.choice([1, 3, m]))
    print(*row)
