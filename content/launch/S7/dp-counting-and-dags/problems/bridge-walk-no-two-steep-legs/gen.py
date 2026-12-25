import random
import sys

# Args: seed n kind m. kind: tiny, big, loose (random legs), ladder (parallel flat legs),
# detour (the shortest way in is steep, a longer flat way is needed), twin (a flat and a steep
# leg of equal length each step), long (one line of 10^6 metre legs, deep and past 32 bits).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, m = A[1], A[2], A[3]
label = [1] + rng.sample(range(2, n), n - 2) + [n]
legs = []
if kind == "ladder":
    for i in range(n - 1):
        legs += [(i, i + 1, 5, 0), (i, i + 1, 5, 0)]
    legs = legs[:100000]
elif kind == "detour":
    for i in range(0, n - 2, 2):
        legs += [(i, i + 1, 1, 1), (i, i + 1, 2, 0), (i + 1, i + 2, 1, 1), (i + 1, i + 2, 10, 0)]
    if n % 2 == 0:
        legs.append((n - 2, n - 1, 1, 0))
elif kind == "twin":
    for i in range(n - 1):
        legs += [(i, i + 1, 5, 0), (i, i + 1, 5, 1)]
elif kind == "long":
    legs = [(i, i + 1, 10**6, i % 2) for i in range(n - 1)]
else:
    top = 3 if kind == "tiny" else 10**6
    if kind != "loose":
        for i in range(n - 1):
            legs.append((i, i + 1, rng.randint(1, top), rng.randint(0, 1)))
    for _ in range(m):
        x = rng.randint(0, n - 2)
        y = min(n - 1, x + rng.randint(1, 3 if n > 100 else n))
        legs.append((x, y, rng.randint(1, top), rng.randint(0, 1)))
    legs = legs[:100000]
rng.shuffle(legs)
print(n, len(legs))
for x, y, d, h in legs:
    print(label[x], label[y], d, h)
