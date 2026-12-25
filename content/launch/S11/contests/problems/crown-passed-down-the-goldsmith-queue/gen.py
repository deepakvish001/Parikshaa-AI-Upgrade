import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind == "random":
    for i in range(n):
        rows.append((rng.randrange(1, 100001), rng.randrange(0, 100001), rng.randrange(0, 100001), rng.randrange(1, 1001)))
elif kind == "tiny":
    for i in range(n):
        rows.append((rng.randrange(1, 7), rng.randrange(0, 4), rng.randrange(0, 4), rng.randrange(1, 4)))
elif kind == "ties":
    for i in range(n):
        rows.append((rng.randrange(1, 5), rng.randrange(0, 5), rng.randrange(0, 5), 2))
elif kind == "open":
    for i in range(n):
        rows.append((rng.randrange(1, 9), 100000, 100000, rng.randrange(1, 3)))
elif kind == "rising":
    for i in range(n):
        s = min(100000, 2 * i + 1 + rng.randrange(0, 3))
        rows.append((s, rng.randrange(0, 30), rng.randrange(0, 30), rng.randrange(1, 1001)))
elif kind == "same":
    for i in range(n):
        rows.append((500, 0, 0, 1))
elif kind == "falling":
    for i in range(n):
        rows.append((100000 - 2 * i, 100000, 100000, 1000))
elif kind == "reach":
    for i in range(n):
        s = min(100000, 1 + i * 100000 // n + rng.randrange(0, 500))
        rows.append((s, rng.choice([0, 1, 5000]), rng.choice([0, 700, 100000]), rng.randrange(1, 1001)))
elif kind == "layers":
    for i in range(n):
        s = i * 20 // n + 1
        rows.append((s, 1, 1, 1000 if rng.random() < 0.05 else 7))
else:
    for i in range(n):
        s = rng.randrange(1, 2001)
        rows.append((s, rng.randrange(0, 60), rng.randrange(0, 60), rng.randrange(990, 1001)))
print(n)
for row in rows:
    print(*row)
