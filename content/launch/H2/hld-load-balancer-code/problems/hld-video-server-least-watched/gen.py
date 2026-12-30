import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, servers, limit, kind = A[0], A[1], A[2], A[3], A[4]
print(n + 1)
print(limit, *[f"v{i}" for i in range(1, servers + 1)])
now, ends = 0, []
for _ in range(n):
    if kind == "exact" and ends and rng.random() < 0.6:
        now = max(now, rng.choice(ends[-6:]))
    elif kind == "rush":
        now += rng.choice([0, 0, 0, 1])
    elif kind == "gaps":
        now += rng.choice([0, 0, 0, 1, 1, 25])
    else:
        now += rng.choice([0, 1, 1, 2, 3])
    if kind == "long":
        minutes = rng.choice([1, 2, 3, 400])
    elif kind == "rush":
        minutes = rng.randint(1, max(2, servers * limit * 3))
    else:
        minutes = rng.randint(1, 12)
    minutes = min(minutes, 1000)
    ends.append(now + minutes)
    print(now, minutes)
