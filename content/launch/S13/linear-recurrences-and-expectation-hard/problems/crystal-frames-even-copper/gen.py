import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, d = A[1], A[2], A[3], A[4]
rods = []
if kind == "stripe":
    # every pair in reach once; copper for odd distances: many diagonal sums are 0
    for u in range(1, n):
        for v in range(u + 1, min(n, u + d) + 1):
            rods.append((u, v, (v - u) % 2))
    if len(rods) > m:
        rods = rods[:m]
elif kind == "twin":
    # each rod once in copper and once in silver: as many even frames as odd ones
    for v in range(2, n + 1):
        u = max(1, v - rng.randint(1, d))
        rods += [(u, v, 0), (u, v, 1)]
elif kind == "broken":
    # one atom has no rod to the left
    cut = rng.randint(2, n)
    while len(rods) < m:
        u = rng.randint(1, n - 1)
        v = rng.randint(u + 1, min(n, u + d))
        if not u < cut <= v:
            rods.append((u, v, rng.randint(0, 1)))
        elif n == 2:
            break
else:
    for v in range(2, n + 1):
        rods.append((max(1, v - rng.randint(1, d)), v, rng.randint(0, 1)))
    while len(rods) < m:
        u = rng.randint(1, n - 1)
        v = rng.randint(u + 1, min(n, u + d))
        if kind == "far":
            v = min(n, u + d)
        rods.append((u, v, rng.randint(0, 1)))
    if kind == "copper":
        rods = [(u, v, 1) for u, v, c in rods]
    elif kind == "silver":
        rods = [(u, v, 0) for u, v, c in rods]
    elif kind == "rare":
        rods = [(u, v, int(rng.random() < 0.1)) for u, v, c in rods]
rng.shuffle(rods)
print(n, len(rods), d)
for r in rods:
    print(*r)
