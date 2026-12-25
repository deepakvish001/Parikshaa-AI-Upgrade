import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind = A[1], A[2]
big = kind.startswith("max")
shape = {"maxpath": "path", "maxsmall": "path", "maxstar": "star", "maxdeep": "deep", "maxrandom": "random"}.get(kind, kind)
if shape not in ("path", "star", "binary", "deep", "random"):
    shape = rng.choice(["random", "path", "deep", "binary", "star"])
raw = parents(n, shape) if n > 1 else []
label = [1] + rng.sample(range(2, n + 1), n - 1)
if kind == "maxpath":
    label = [1] + list(range(n, 1, -1))
par = {}
for i, p in enumerate(raw):
    par[label[i + 1]] = label[p - 1]
if kind == "maxpath" or kind == "maxstar":
    k, d, h, r = 1, [100] * (n - 1), [10**4] * n, [0] * n
elif kind == "maxsmall":
    k, d, h, r = 7, [100] * (n - 1), [10**4] * n, [rng.randint(0, 3) for _ in range(n)]
elif big:
    k = rng.randint(1, 50)
    d = arr(n - 1, 1, 100)
    h = arr(n, 0, 10**4)
    r = arr(n, 0, 10**4)
elif kind == "full":
    k, d, h, r = 3, arr(n - 1, 1, 9), arr(n, 0, 3), arr(n, 3, 9)
elif kind == "exact":
    k, d, h, r = 4, arr(n - 1, 1, 5), [4 * rng.randint(0, 3) for _ in range(n)], [0] * n
else:
    k = rng.randint(1, 5)
    d = arr(n - 1, 1, 9)
    h = arr(n, 0, 8)
    r = [rng.choice([0, 0, rng.randint(0, 12)]) for _ in range(n)]
print(n, k)
print(*[par[i] for i in range(2, n + 1)])
print(*d)
print(*h)
print(*r)
