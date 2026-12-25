import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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
shape = {"line": "path", "path": "path", "broom": "path", "star": "star", "deep": "deep", "binary": "binary", "random": "random"}[kind]
par = parents(n, shape) if n > 1 else []
if kind == "broom":
    par = [i + 1 if i < n // 2 else n // 2 for i in range(n - 1)]
depth = [0, 0]
for i in range(2, n + 1):
    depth.append(depth[par[i - 2]] + 1)
if kind == "line":
    lab = list(range(n + 1))
else:
    lab = [0] + perm(n)
up = [0] * (n + 1)
for i in range(2, n + 1):
    up[lab[i]] = lab[par[i - 2]]
print(n, q)
print(*up[1:])
top = max(depth)
far = [i for i in range(1, n + 1) if depth[i] >= top * 3 // 4]
for _ in range(q):
    v = rng.choice(far) if rng.random() < 0.6 else rng.randint(1, n)
    d = depth[v]
    r = rng.random()
    if r < 0.4:
        k = d - rng.randint(0, min(d, max(1, d // 8)))
    elif r < 0.55:
        k = rng.randint(0, d)
    elif r < 0.65:
        k = d
    elif r < 0.75:
        k = d + 1
    elif r < 0.8:
        k = rng.choice([0, n - 1, n])
    elif r < 0.9:
        k = (1 << n.bit_length()) * rng.randint(1, 3) + rng.randint(0, d)
    else:
        k = rng.choice([10**9, 2**16, 2**16 + 1, 2**29 + 1, rng.randint(n, 10**9)])
    print(lab[v], min(k, 10**9))
