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


kind = A[1]
n = A[2]
if kind in ("random", "path", "star", "binary", "deep"):
    up = parents(n, kind) if n > 1 else []
    hi = rng.choice([3, 20, 10**6])
    crowd = [rng.randint(1, hi) for _ in range(n)]
elif kind == "rising":
    up = list(range(1, n))
    crowd = [i + 1 for i in range(n)]
elif kind == "falling":
    up = list(range(1, n))
    crowd = [10**6 - i for i in range(n)]
elif kind == "equal":
    up = list(range(1, n))
    crowd = [777] * n
elif kind == "broom":
    half = n // 2
    up = list(range(1, half)) + [half] * (n - half)
    crowd = [10**6] + [500000 - i for i in range(half - 1)] + [600000] * (n - half)
elif kind == "branches":
    up = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
    crowd = [rng.randint(1, 9) for _ in range(n)]
name = list(range(1, n + 1))
if kind != "path" and kind != "falling":
    rest = name[1:]
    rng.shuffle(rest)
    name = [1] + rest
value = [0] * n
for i in range(n):
    value[name[i] - 1] = crowd[i]
tracks = [(name[up[i] - 1], name[i + 1]) for i in range(n - 1)]
rng.shuffle(tracks)
print(n)
print(*value)
for u, v in tracks:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
