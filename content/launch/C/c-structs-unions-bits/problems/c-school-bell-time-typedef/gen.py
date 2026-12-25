import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "late":
    h, m = 23, rng.randint(30, 59)
else:
    h, m = rng.randint(0, 23), rng.randint(0, 59)
print(h, m, n)
pick = {"short": lambda: rng.randint(0, 30), "hours": lambda: 60 * rng.randint(0, 3), "days": lambda: rng.choice([1440, 2880, 1439, 1441]),
        "long": lambda: rng.randint(90000, 100000), "late": lambda: rng.randint(0, 100)}.get(kind, lambda: rng.randint(0, 2000))
print(*[pick() for _ in range(n)])
