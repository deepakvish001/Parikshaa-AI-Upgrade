import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
cap = {"small": rng.randint(1, 10), "big": 1000000, "one": 1}.get(kind, rng.randint(5, 50))
start = rng.choice([0, cap, rng.randint(0, cap)])
print(n, start, cap)
if kind == "big":
    out = [rng.randint(-1000000, 1000000) for _ in range(n)]
elif kind == "up":
    out = [rng.randint(0, 7) for _ in range(n)]
elif kind == "down":
    out = [-rng.randint(0, 7) for _ in range(n)]
elif kind == "swing":
    out = [rng.choice([-1, 1]) * cap * 2 for _ in range(n)]
else:
    lim = cap + 3
    out = [rng.randint(-lim, lim) for _ in range(n)]
print(*out)
