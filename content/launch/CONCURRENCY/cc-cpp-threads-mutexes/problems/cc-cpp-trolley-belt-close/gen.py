import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    cap, p, c, n, top = rng.randint(1, 5), rng.randint(1, 4), rng.randint(1, 4), rng.randint(0, 14), 20
    if kind == "single":
        p, c = 1, 1
    if kind == "tight":
        cap, n = 1, rng.randint(8, 20)
    if kind == "wide":
        cap, n = 50, rng.randint(0, 10)
    if kind == "waiting":
        cap, p, c, n = rng.randint(1, 3), 4, 4, rng.randint(12, 20)
    if kind == "big":
        cap, p, c, n, top = rng.randint(1, 50), 4, 4, 300, 1000000000
    if kind == "plus":
        cap, p, c, n, top = 50, 1, 1, 300, 1000000000
    values = [top if kind == "plus" else rng.randint(-top, top) for _ in range(n)]
    print(cap, p, c, n, *values)
