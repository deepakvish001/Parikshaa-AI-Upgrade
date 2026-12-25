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


n, q, shape, late = A[1], A[2], A[3], A[4]
if shape == "path":
    up = parents(n, "path")
elif shape == "star":
    up = parents(n, "star")
elif shape == "binary":
    up = parents(n, "binary")
elif shape == "deep":
    up = parents(n, "deep")
elif shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
else:
    up = parents(n, "random")
par = [0, 0] + list(up)
depth = [0] * (n + 1)
for i in range(2, n + 1):
    depth[i] = depth[par[i]] + 1
jump = [[1] * (n + 1)]
for i in range(2, n + 1):
    jump[0][i] = par[i]
for _ in range(16):
    last = jump[-1]
    jump.append([last[last[i]] for i in range(n + 1)])
def lca(x, y):
    if depth[x] < depth[y]:
        x, y = y, x
    for k in range(16, -1, -1):
        if depth[x] - (1 << k) >= depth[y]:
            x = jump[k][x]
    if x == y:
        return x
    for k in range(16, -1, -1):
        if jump[k][x] != jump[k][y]:
            x, y = jump[k][x], jump[k][y]
    return par[x]
def dist(x, y):
    return depth[x] + depth[y] - 2 * depth[lca(x, y)]
def mid(x, y, z):
    return max(lca(x, y), lca(x, z), lca(y, z), key=lambda u: depth[u])
def spot():
    if shape in ("path", "broom", "deep") and late != 2 and rng.random() < 0.5:
        return rng.choice([rng.randint(1, max(1, n // 20)), rng.randint(max(1, n - n // 20), n)])
    return rng.randint(1, n)
print(n, q)
if n > 1:
    print(*up)
top = 2000000000
for _ in range(q):
    a, b, c, d = spot(), spot(), spot(), spot()
    roll = rng.random()
    if roll < 0.12:
        c, d = b, a
    elif roll < 0.2:
        c, d = a, b
    elif roll < 0.25:
        b = a
    x, y = mid(a, b, c), mid(a, b, d)
    enter = x if dist(a, x) < dist(a, y) else y
    length = dist(x, y)
    da = dist(a, enter)
    dc = dist(c, x)
    delta = rng.choice([0, 0, length, -length, length + 1, -length - 1, rng.randint(-length, length), rng.randint(-length, length)])
    if late == 1:
        base = top - rng.randint(0, 3 * n)
    elif late == 0:
        base = rng.randint(0, 4)
    else:
        base = rng.randint(0, 1000000)
    s = base
    t = s + da - dc + delta
    if t < 0:
        s, t = s - t, 0
    if s > top:
        t, s = max(0, t - (s - top)), top
    if t > top:
        s, t = max(0, s - (t - top)), top
    if rng.random() < 0.1:
        s, t = rng.randint(0, 6), rng.randint(0, 6)
    print(a, b, s, c, d, t)
