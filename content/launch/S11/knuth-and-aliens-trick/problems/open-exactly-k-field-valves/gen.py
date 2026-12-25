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
shape = A[3] if len(A) > 3 else "random"
if shape == "caterpillar":
    par = []
    spine = 1
    for i in range(2, n + 1):
        if i % 2 == 0:
            par.append(spine)
            spine = i
        else:
            par.append(spine)
else:
    par = parents(n, shape)
hi = 10000
if kind == "tiny":
    w = arr(n - 1, 1, 3)
elif kind == "flat":
    w = [rng.choice([1, hi])] * (n - 1)
elif kind == "alt":
    depth = [0, 0]
    for u in par:
        depth.append(depth[u] + 1)
    w = [rng.randint(9000, hi) if depth[i] % 2 == 0 else rng.randint(1, 50) for i in range(2, n + 1)]
elif kind == "middle":
    w = [rng.choice([1, 2, hi]) for _ in range(n - 1)]
else:
    w = arr(n - 1, 1, hi)
capmode = rng.choice(["one", "two", "mix", "free"]) if len(A) <= 4 else A[4]
if capmode == "one":
    c = [1] * n
elif capmode == "two":
    c = [2] * n
elif capmode == "free":
    c = [n] * n
else:
    c = [rng.randint(1, 3) for _ in range(n)]
used = [0] * (n + 1)
pick = [[] for _ in range(n + 1)]
most = 0
left = [0] + c
for i in range(n, 1, -1):
    u = par[i - 2]
    if left[i] and left[u]:
        left[i] -= 1
        left[u] -= 1
        most += 1
where = A[5] if len(A) > 5 else "rand"
if where == "max":
    k = most
elif where == "over":
    k = min(n - 1, most + 1)
elif where == "near":
    k = max(0, most - rng.randint(0, 2))
elif where == "half":
    k = most // 2
else:
    k = rng.randint(0, most)
print(n, k)
print(*c)
for u, x in zip(par, w):
    print(u, x)
