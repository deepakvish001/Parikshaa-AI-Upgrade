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


n, k, kind = A[1], A[2], A[3]
if kind in ("path", "zigzag", "mostly"):
    par = [i for i in range(1, n)]
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "broom":
    half = max(1, n // 2)
    par = [i if i < half else half for i in range(1, n)]
elif kind == "binary":
    par = [(i + 1) // 2 for i in range(1, n)]
elif kind == "caterpillar":
    spine = max(1, n // 3)
    par = [i if i < spine else rng.randint(1, spine) for i in range(1, n)]
else:
    par = parents(n, "deep" if kind.startswith("deep") else "random")
label = list(range(1, n + 1))
rng.shuffle(label)
arrows = []
depth = [0] * (n + 1)
for child in range(2, n + 1):
    p = par[child - 2]
    depth[child] = depth[p] + 1
    down = True
    if kind in ("path", "deepdown"):
        down = True
    elif kind == "zigzag":
        down = depth[child] % 2 == 0
    elif kind == "mostly":
        down = rng.random() < 0.9
    elif kind == "caterpillar":
        down = child <= n // 3 or rng.random() < 0.5
    else:
        down = rng.random() < 0.5
    a, b = (p, child) if down else (child, p)
    arrows.append((label[a - 1], label[b - 1]))
rng.shuffle(arrows)
print(n, k)
for a, b in arrows:
    print(a, b)
