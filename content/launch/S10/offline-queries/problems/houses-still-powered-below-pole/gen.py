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
q = n
hi = 6 if n <= 60 else 10**5
shape = {"path": "path", "star": "star", "deep": "deep", "binary": "binary"}.get(kind, "random")
p = parents(n, shape) if n > 1 else []
s = arr(n - 1, 1, hi) if n > 1 else []
if kind == "path" and n > 100:
    s = [rng.randint(hi - 3, hi) for _ in range(n - 1)]
h = arr(n, 0, 3 if n <= 60 else 100)
print(n, q)
print(*p)
print(*s)
print(*h)
for _ in range(q):
    v, w = rng.randint(1, n), rng.randint(1, hi)
    if rng.random() < 0.3:
        v = 1
    if kind == "path" and n > 100:
        v, w = rng.randint(1, 30), rng.randint(1, hi - 3)
    if kind == "edge" and n > 1:
        w = s[rng.randrange(n - 1)]
    print(v, w)
