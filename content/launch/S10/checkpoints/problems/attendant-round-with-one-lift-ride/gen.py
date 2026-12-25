import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
edges = []
for v in range(2, n + 1):
    if kind == "path":
        p = v - 1
    elif kind == "star":
        p = 1
    elif kind == "legs":
        p = 1 if v <= 4 else v - 3
    elif kind == "broom":
        p = v - 1 if v <= n // 2 else n // 2
    elif kind == "comb":
        half = max(1, n // 2)
        p = v - 1 if v <= half else rng.randint(1, half)
    elif kind == "binary":
        p = v // 2
    elif kind == "deep":
        p = rng.randint(max(1, v - 3), v - 1)
    else:
        p = rng.randint(1, v - 1)
    edges.append((p, v))
name = list(range(1, n + 1))
rng.shuffle(name)
degree = [0] * (n + 1)
for a, b in edges:
    degree[a] += 1
    degree[b] += 1
leaves = [v for v in range(1, n + 1) if degree[v] <= 1]
mode = rng.randint(0, 3)
if mode == 0:
    pool, k = leaves, len(leaves)
elif mode == 1:
    pool, k = leaves, rng.randint(1, len(leaves))
elif mode == 2:
    pool, k = range(1, n + 1), rng.randint(1, min(n, 4))
else:
    pool, k = range(1, n + 1), rng.randint(1, n)
waiting = rng.sample(list(pool), k)
print(n, k)
for a, b in edges:
    print(name[a - 1], name[b - 1])
print(*[name[v - 1] for v in waiting])
