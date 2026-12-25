import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
L = rng.randint(1, max(1, n // 2 + 1))
p, q = rng.randint(0, 12), rng.randint(0, 12)
rooms = [rng.randint(0, 12) for i in range(n)]
if kind == "one":
    L = 1
elif kind == "free":
    L = n
elif kind == "two":
    L = min(2, n)
elif kind == "ends":
    rooms = [rng.choice([0, 1, 100, 101]) for i in range(n)]
    p, q = 0, 100
elif kind == "same":
    rooms = [rng.choice([5, 6]) for i in range(n)]
elif kind == "big":
    p, q = 0, 0
    rooms = [rng.choice([0, 10**9]) for i in range(n)]
    L = n
    if rng.random() < 0.5:
        L = 1
elif kind in ("large", "wide", "cluster"):
    p, q = rng.randint(0, 10**9), rng.randint(0, 10**9)
    rooms = [rng.randint(0, 10**9) for i in range(n)]
    L = n if kind == "wide" else rng.randint(1, n)
    if kind == "cluster":
        rooms = [rng.choice([0, 500000000, 10**9]) + rng.randint(0, 100) if x % 3 else x for x in rooms]
        rooms = [min(x, 10**9) for x in rooms]
        L = 7
elif kind == "flip":
    p, q = 0, 10**9
    rooms = [(0 if i % 2 else 10**9) for i in range(n)]
    L = 3
print(n, L, p, q)
print(*rooms)
