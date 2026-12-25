import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, top, big, kind = A[1], A[2], A[3], A[4]
rows = []
for i in range(m):
    if kind == "points":
        x = rng.randint(1, top)
        rows.append((x, x))
    elif kind == "pairs":
        if i % 2 == 0:
            x = rng.randint(1, max(1, top // 4)) * 2
            rows.append((x, x))
            y = rng.randint(1, max(1, top // 4)) * 2
        else:
            rows.append((y, y))
    elif kind == "cancel":
        if i % 2 == 0:
            x = rng.randint(1, top)
            y = rng.randint(x, top)
        rows.append((x, y))
    elif kind == "wide":
        rows.append((rng.randint(1, max(1, top // 1000)), top - rng.randint(0, top // 1000)))
    elif kind == "deep":
        k = rng.randint(30, 58)
        x = rng.randrange(1, 4, 2) << k
        rows.append((x, x))
    else:
        x, y = rng.randint(1, top), rng.randint(1, top)
        rows.append((min(x, y), max(x, y)))
print(m, big)
for x, y in rows:
    print(x, y)
