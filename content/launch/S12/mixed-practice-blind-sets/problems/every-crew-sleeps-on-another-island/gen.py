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


n, kind, top = A[1], A[2], A[3]
if kind == "random":
    up = parents(n, "random")
elif kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "broom":
    half = n // 2
    up = [i if i < half else half for i in range(1, n)]
elif kind == "spider":
    up = [1 if i <= n // 2 else i - n // 2 for i in range(1, n)]
else:
    up = parents(n, "binary")
name = list(range(1, n + 1))
rng.shuffle(name)
rows = []
for i, p in enumerate(up):
    if top == 0:
        w = 10**8
    else:
        w = rng.randint(1, top)
    a, b = name[i + 1], name[p - 1]
    if rng.random() < 0.5:
        a, b = b, a
    rows.append((a, b, w))
rng.shuffle(rows)
print(n)
for row in rows:
    print(*row)
