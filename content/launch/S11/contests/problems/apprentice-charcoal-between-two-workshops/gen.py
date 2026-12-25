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


n, kind = A[1], A[2]
shape = {"path": "path", "star": "star", "deep": "deep", "binary": "binary"}.get(kind.split("-")[0], "random")
par = parents(n, shape) if n > 1 else []
if kind.split("-")[0] == "broom":
    par = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
rest = kind.split("-")[1] if "-" in kind else "mixed"
top = 10**9 if n > 100 else 5
name = perm(n)
lanes = []
for i in range(2, n + 1):
    a, b = name[i - 1], name[par[i - 2] - 1]
    if rng.random() < 0.5:
        a, b = b, a
    if rest == "up":
        c = rng.randint(0, top)
    elif rest == "max":
        c = top
    elif rest == "zero":
        c = 0
    elif rest == "swing":
        c = top if i % 2 else -top
    elif rest == "down":
        c = -rng.randint(0, top)
    else:
        c = rng.randint(-top, top)
    lanes.append((a, b, c))
if rest in ("up", "max", "zero"):
    h = rng.choice([0, 10**14])
elif rest == "down":
    h = rng.randint(0, top * 40)
elif rest == "swing":
    h = rng.choice([0, top, top - 1])
else:
    h = rng.choice([0, rng.randint(0, 2 * top), rng.randint(0, 30 * top), 10**14 if rng.random() < 0.2 else top])
rng.shuffle(lanes)
print(n, h)
for x in lanes:
    print(*x)
