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


n, kind, mode = A[1], A[2], A[3]
print(n)
up = parents(n, kind) if n > 1 else []
deg = [0] * n
for i, u in enumerate(up, 1):
    deg[i] += 1
    deg[u - 1] += 1
if mode == "leaves":
    t = [rng.randint(1, 2) if deg[i] <= 1 else 0 for i in range(n)]
elif mode == "one":
    t = [0] * n
    t[rng.randrange(n)] = 1
elif mode == "two":
    t = [0] * n
    t[n - 1] = 1
    t[0] = 2
elif mode == "dense":
    t = [rng.randint(0, 2) for _ in range(n)]
elif mode == "scrap":
    t = [2 if deg[i] <= 1 else 0 for i in range(n)]
else:
    t = [rng.randint(1, 2) if rng.random() < 0.1 else 0 for _ in range(n)]
if not any(t):
    t[n - 1] = 1
print(*t)
if up:
    print(*up)
