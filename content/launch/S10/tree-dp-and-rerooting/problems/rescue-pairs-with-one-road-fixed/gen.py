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


n, shape, mode = A[1], A[2], A[3]
if shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif shape == "comb":
    up = [i - 1 if i <= (n + 1) // 2 else i - (n + 1) // 2 for i in range(2, n + 1)]
elif shape == "hubs":
    up = [i - 1 if i <= 3 else rng.randint(1, 3) for i in range(2, n + 1)]
else:
    up = parents(n, shape)
name = list(range(1, n + 1))
if mode != "plain":
    rng.shuffle(name)
rows = []
for i in range(2, n + 1):
    a, b = name[up[i - 2] - 1], name[i - 1]
    if rng.random() < 0.5:
        a, b = b, a
    if mode == "equal":
        w = 1000000
    elif mode == "tiny":
        w = rng.randint(1, 3)
    elif mode == "plain":
        w = 1000000 - (i % 2)
    else:
        w = rng.randint(1, 1000000)
    rows.append((a, b, w))
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
