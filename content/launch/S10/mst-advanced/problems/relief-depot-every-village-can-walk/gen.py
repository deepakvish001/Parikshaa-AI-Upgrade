import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, m, shape, mode, top = A[1], A[2], A[3], A[4], A[5]
name = list(range(1, n + 1))
rng.shuffle(name)
up = parents(n, shape) if n > 1 else []
roads = []
for i, p in enumerate(up[:m]):
    if mode == "nest":
        w = i + 1
    elif mode in ("all", "flat"):
        w = 1
    else:
        w = rng.randint(1, top)
    roads.append((name[p - 1], name[i + 1], w))
while len(roads) < m and n > 1:
    a, b = rng.sample(name, 2)
    roads.append((a, b, top if mode in ("nest", "all", "flat") else rng.randint(1, top)))
rng.shuffle(roads)
limits = [0] * n
if mode == "nest":
    for i, x in enumerate(name):
        limits[x - 1] = i if rng.random() < 0.7 else 0
elif mode == "all":
    limits = [10**9] * n
elif mode == "flat":
    limits = [1] * n
elif mode == "none":
    limits = [0] * n
elif mode == "exact" and roads:
    limits = [rng.choice(roads)[2] for _ in range(n)]
elif mode == "high":
    limits = [rng.randint(top // 2, top) for _ in range(n)]
else:
    limits = [rng.randint(0, top) for _ in range(n)]
if mode == "none":
    costs = [10**9] * n
elif mode in ("nest", "high"):
    costs = [rng.randint(10**9 - 1000, 10**9) for _ in range(n)]
else:
    costs = [rng.randint(1, rng.choice([5, 1000, 10**9])) for _ in range(n)]
print(n, len(roads))
print(*limits)
print(*costs)
for r in roads:
    print(*r)
