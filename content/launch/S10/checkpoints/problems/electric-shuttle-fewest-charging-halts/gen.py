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


n, q, kind = A[1], A[2], A[3]
shape = {"path": "path", "star": "star", "deep": "deep", "binary": "binary"}.get(kind, "random")
if kind in ("longpath", "exact", "huge"):
    shape = "path"
if kind == "mix":
    shape = rng.choice(["random", "deep", "path", "binary"])
ps = parents(n, shape) if n > 1 else []
if kind == "huge":
    r = 10**9
    ws = [rng.randint(6 * 10**8, 10**9) for _ in ps]
elif kind == "exact":
    w = rng.randint(1, 5)
    r = w * rng.randint(1, 6)
    ws = [w for _ in ps]
elif kind == "longpath":
    r = rng.randint(20, 100)
    ws = [rng.randint(1, 10) for _ in ps]
elif kind == "star":
    r = rng.randint(2, 20)
    ws = [rng.randint(1, r) for _ in ps]
else:
    r = rng.randint(3, 15) if n < 100 else rng.randint(10, 10**5)
    ws = [rng.randint(1, min(r, rng.choice([3, 10, r]))) for _ in ps]
print(n, q, r)
for p, w in zip(ps, ws):
    print(p, w)
for i in range(q):
    if kind in ("longpath", "huge", "exact") and n > 100:
        a, b = rng.randint(n - 50, n), rng.randint(1, 50)
        if i % 2:
            a, b = b, a
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    print(a, b)
