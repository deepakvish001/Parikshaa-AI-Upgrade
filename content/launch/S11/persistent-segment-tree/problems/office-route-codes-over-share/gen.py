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


n, q, top, kind = A[1], A[2], A[3], A[4]
if kind in ("path", "stripes", "deep"):
    shape = "path" if kind != "deep" else "deep"
elif kind == "star":
    shape = "star"
elif kind == "binary":
    shape = "binary"
else:
    shape = "random"
p = parents(n, shape)
if kind == "comb":
    p = [i - 1 if i <= n // 2 else rng.randint(max(1, n // 2 - 5), n // 2) for i in range(2, n + 1)]
if kind == "stripes":
    c = [i % top + 1 for i in range(n)]
else:
    c = arr(n, 1, top)
    if rng.random() < 0.5 or kind == "star":
        for i in range(n):
            if rng.random() < 0.4:
                c[i] = 1
print(n, q)
print(*c)
if n > 1:
    print(*p)
for _ in range(q):
    u, v = rng.randint(1, n), rng.randint(1, n)
    if kind in ("path", "stripes"):
        u, v = rng.randint(1, min(n, 5)), n - rng.randint(0, min(4, n - 1))
        if rng.random() < 0.5:
            u, v = v, u
    elif rng.random() < 0.1:
        v = u
    print(u, v, rng.randint(2, 5))
