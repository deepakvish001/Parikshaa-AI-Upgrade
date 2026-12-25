import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("small", "point", "full"):
    t = rng.randint(1, 5)
else:
    t = 50
print(t)
for _ in range(t):
    size = n
    if kind == "small":
        size = rng.randint(1, n)
        x = sorted([rng.randint(1, 8) for _ in range(2)])
        y = sorted([rng.randint(1, 8) for _ in range(2)])
    elif kind == "point":
        x = sorted([rng.randint(1, 6) for _ in range(2)])
        y = [x[0] * 1, x[1]]
    elif kind == "full":
        size = rng.randint(1, n)
        x = [1, rng.choice([n, 100, 1000000])]
        y = [1, 1]
    elif kind == "wide":
        x = [1, 1000000]
        y = [1, 1]
    elif kind == "narrow":
        k = rng.randint(1000, 999000)
        x = [k, 1000000]
        y = [k + rng.randint(0, 3), 1000000]
    elif kind == "close":
        k = rng.randint(2, 999999)
        x = [k - 1, k]
        y = [k - 1, k]
    else:
        x = sorted([rng.randint(1, 1000000) for _ in range(2)])
        y = sorted([rng.randint(1, 1000000) for _ in range(2)])
    if x[0] * y[1] > y[0] * x[1]:
        x, y = y, x
    print(size, x[0], x[1], y[0], y[1])
