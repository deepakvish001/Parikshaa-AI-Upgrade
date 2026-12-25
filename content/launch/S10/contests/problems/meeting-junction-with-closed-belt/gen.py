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


n, q, kind = A[1], A[2], A[3]
if kind in ("path", "pathends"):
    par = parents(n, "path")
elif kind in ("star", "binary", "deep"):
    par = parents(n, kind)
elif kind == "broom":
    half = n // 2
    par = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "comb":
    half = n // 2
    par = [i - 1 if i <= half else i - half for i in range(2, n + 1)]
elif kind == "two":
    par = [1 if i <= 3 else i - 2 for i in range(2, n + 1)]
else:
    par = parents(n, rng.choice(["random", "deep"]))
p = [0, 0] + par
if kind == "pathends":
    w = [0] * n
    for i in range(n - 100, n):
        w[i] = 10000
    w[0] = 1
elif kind in ("path", "broom", "comb"):
    w = arr(n, 9000, 10000)
elif kind == "two":
    w = [1] * n
elif kind == "star":
    w = arr(n, 0, 2)
    if rng.random() < 0.5:
        w[0] = 0
else:
    w = arr(n, 0, rng.choice([1, 2, 3, 10000]))
size = [1] * (n + 1)
for i in range(n, 1, -1):
    size[p[i]] += size[i]
tin = [0] * (n + 1)
slot = [1] * (n + 1)
order = [1] * n
for i in range(2, n + 1):
    tin[i] = slot[p[i]]
    slot[p[i]] += size[i]
    slot[i] = tin[i] + 1
    order[tin[i]] = i
line_like = kind in ("path", "pathends", "broom", "comb")
asks = []
for _ in range(q):
    if line_like:
        v = rng.randint(1, max(1, n // 100))
    else:
        v = rng.choice([1, 1, rng.randint(1, n)])
    u = 0
    if size[v] > 1 and rng.random() < 0.7:
        low = size[v] // 2 if line_like and size[v] > 3 else 1
        u = order[tin[v] + rng.randint(low, size[v] - 1)]
    asks.append((v, u))
print(n, q)
if n > 1:
    print(*par)
print(*w)
for v, u in asks:
    print(v, u)
