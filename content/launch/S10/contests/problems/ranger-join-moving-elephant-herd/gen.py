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
if kind in ("path", "star", "binary", "deep", "random"):
    up = parents(n, kind)
elif kind == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "comb":
    up = [1] if n > 1 else []
    for i in range(3, n + 1):
        up.append(i - 2)
print(n, q)
if n > 1:
    print(*up)
par = [0, 0] + list(up)
for _ in range(q):
    mode = rng.randint(0, 5)
    a, b, c = rng.randint(1, n), rng.randint(1, n), rng.randint(1, n)
    if mode == 1:
        c = b
    elif mode == 2:
        c = a
    elif mode in (3, 4):
        low = max(a, b)
        path = [low]
        while path[-1] > 1 and len(path) < 40:
            path.append(par[path[-1]])
        c = rng.choice(path)
        if mode == 4:
            a, b = low, path[-1]
    elif mode == 5:
        a, b = n, max(1, n - rng.randint(0, 3))
    print(a, b, c)
