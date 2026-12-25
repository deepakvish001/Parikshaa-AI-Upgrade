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
    if mode == "chain":
        w = i + 1
    elif mode in ("flat", "all"):
        w = top
    else:
        w = rng.randint(1, top)
    roads.append((name[p - 1], name[i + 1], w))
while len(roads) < m and n > 1:
    a, b = rng.sample(name, 2)
    roads.append((a, b, top if mode in ("flat", "all", "chain") else rng.randint(1, top)))
rng.shuffle(roads)
if mode == "all":
    power = [10**9] * n
elif mode == "flat":
    power = [(top + 1) // 2 if rng.random() < 0.5 else top // 2 for _ in range(n)]
elif mode == "chain":
    power = [rng.randint(0, top) for _ in range(n)]
elif mode == "few":
    power = [top if rng.random() < 0.05 else 0 for _ in range(n)]
elif mode == "exact" and roads:
    power = [rng.choice(roads)[2] // 2 for _ in range(n)]
else:
    power = [rng.randint(0, top) for _ in range(n)]
print(n, len(roads))
print(*power)
for r in roads:
    print(*r)
