import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
hives = []
if kind == "tiny":
    for i in range(n):
        hives.append((rng.randint(-4, 4), rng.randint(-4, 4), rng.randint(0, 2)))
elif kind == "points":
    for i in range(n):
        hives.append((rng.randint(-2, 2), rng.randint(-2, 2), 0))
elif kind == "diag":
    for i in range(n):
        v = rng.randint(-10, 10)
        hives.append((v + rng.randint(-1, 1), v + rng.randint(-1, 1), rng.randint(0, 4)))
elif kind == "anti":
    for i in range(n):
        v = rng.randint(-10, 10)
        hives.append((v, -v + rng.randint(-2, 2), rng.randint(0, 3)))
elif kind == "ring":
    d = 6
    for i in range(n):
        x, y = rng.choice([(0, 0), (d, 0), (0, d), (-d, 0), (0, -d), (d, -d), (-d, d), (d // 2, d // 2)])
        hives.append((x, y, rng.choice([2, 3, 3])))
elif kind == "wide":
    for i in range(n):
        hives.append((rng.randint(-30, 30), rng.randint(-30, 30), rng.randint(0, 20)))
elif kind == "random":
    top = 10**8
    for i in range(n):
        hives.append((rng.randint(-top, top), rng.randint(-top, top), rng.randint(0, rng.choice([10**6, 10**8]))))
elif kind == "far":
    for i in range(n):
        hives.append((-10**8 if i % 2 else 10**8, rng.choice([-10**8, 10**8]), rng.randint(0, 3)))
elif kind == "all":
    for i in range(n):
        hives.append((rng.randint(-5, 5), rng.randint(-5, 5), 10**8))
elif kind == "line":
    for i in range(n):
        hives.append((i * 3 - 100000, 100000 - i * 3, 1))
elif kind == "edge":
    for i in range(n):
        v = rng.choice([-10**8, 10**8])
        hives.append((v, v, rng.choice([10**8, 10**8 - 1, 0])))
print(n)
for h in hives:
    print(*h)
