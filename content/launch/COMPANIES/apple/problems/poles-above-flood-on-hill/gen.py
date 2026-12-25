import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**6 if n > 100 else rng.choice([12, 40, 10**6])
if n > top // 2:
    top = 10**6
if kind in ("top", "top-end", "low"):
    # A hill with heights 1, 2, 3, ... on both sides: small numbers, so a long road and many levels fit in one file.
    peak = n - 1 if kind == "top-end" else n // 2
    h = list(range(1, peak + 1)) + [peak + 1] + list(range(n - 1 - peak, 0, -1))
    if kind == "low":
        levels = [rng.randint(0, 3) for _ in range(q)]
    else:
        levels = [max(0, peak - rng.randint(0, 3)) for _ in range(q)]
    print(n, q)
    print(*h)
    print(*levels)
    sys.exit()
if kind == "up":
    peak = n - 1
elif kind == "down":
    peak = 0
elif kind == "early":
    peak = min(n - 1, rng.randint(0, max(0, n // 10)))
elif kind == "late":
    peak = max(0, n - 1 - rng.randint(0, max(0, n // 10)))
else:
    peak = rng.randrange(n)
highest = top
left = sorted(rng.sample(range(1, highest), peak))
right = sorted(rng.sample(range(1, highest), n - 1 - peak), reverse=True)
h = left + [highest] + right
levels = []
for _ in range(q):
    pick = rng.random()
    if pick < 0.5:
        w = max(0, min(10**6, rng.choice(h) + rng.choice([-1, 0, 1])))
    elif pick < 0.6:
        w = rng.choice([0, highest, highest - 1])
    else:
        w = rng.randint(0, highest)
    levels.append(w)
print(n, q)
print(*h)
print(*levels)
