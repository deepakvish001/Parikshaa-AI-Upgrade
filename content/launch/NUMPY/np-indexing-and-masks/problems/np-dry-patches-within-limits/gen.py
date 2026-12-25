import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "big":
        h = w = size
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    r1, r2 = sorted((rng.randint(1, h), rng.randint(1, h)))
    c1, c2 = sorted((rng.randint(1, w), rng.randint(1, w)))
    lo, hi = sorted((rng.randint(0, 1000), rng.randint(0, 1000)))
    if kind == "same":
        hi = lo
    if kind in ("all", "big"):
        r1, r2, c1, c2 = 1, h, 1, w
    if kind == "onlimit":
        lo, hi = 3, 6
    print(h, w, r1, r2, c1, c2, lo, hi)
    for _ in range(h):
        if kind in ("onlimit",):
            print(*[rng.choice([2, 3, 3, 6, 6, 7, 4]) for _ in range(w)])
        else:
            print(*[rng.randint(0, 1000) for _ in range(w)])
