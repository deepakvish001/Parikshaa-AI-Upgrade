import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
small = [2, 3, 5, 7, 11, 13]
big = [2, 3, 5, 31607, 999983, 999999937]
if kind == "small":
    t = rng.randint(1, 8)
    rows = []
    for _ in range(t):
        b = rng.randint(1, 60)
        rows.append((rng.randint(1, b), b, rng.choice(small)))
elif kind == "powers":
    t = rng.randint(1, 8)
    rows = []
    for _ in range(t):
        p = rng.choice([2, 3, 5])
        q = p ** rng.randint(1, 4)
        b = max(1, q + rng.randint(-1, 1))
        rows.append((rng.choice([1, max(1, b - rng.randint(0, 3))]), b, p))
elif kind == "single":
    rows = []
    for _ in range(rng.randint(1, 6)):
        b = rng.randint(1, 200)
        rows.append((b, b, rng.choice(small + [101, 199])))
elif kind == "large":
    rows = []
    for _ in range(20000):
        b = rng.randint(10**8, 10**9)
        rows.append((rng.randint(1, b), b, rng.choice(big + [rng.choice(small)])))
elif kind == "full":
    rows = [(rng.randint(1, 3), 10**9 - rng.randint(0, 3), 2) for _ in range(20000)]
else:
    rows = [(rng.randint(1, 100), 10**9 - rng.randint(0, 1000), rng.choice([3, 5, 7])) for _ in range(20000)]
print(len(rows))
for r in rows:
    print(*r)
