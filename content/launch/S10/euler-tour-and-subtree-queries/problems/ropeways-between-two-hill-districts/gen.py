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


n, m, q, kind = A[1], A[2], A[3], A[4]
if kind == "comb":
    half = n // 2
    par = list(range(1, half)) + [rng.randint(1, half) for _ in range(n - half)]
elif kind == "broom":
    par = [i if i < n // 2 else n // 2 for i in range(1, n)]
elif kind in ("nested", "twins"):
    par = parents(n, "deep")
else:
    par = parents(n, kind)
name = [1] + [v + 1 for v in perm(n - 1)]
up = [0] * (n + 1)
for i, p in enumerate(par):
    up[name[i + 1]] = name[p - 1]
print(n, m, q)
print(*up[2:])
pool = [rng.sample(range(n), 2) for _ in range(3)]
for _ in range(m):
    if kind == "twins":
        a, b = rng.choice(pool)
    else:
        a, b = rng.sample(range(n), 2)
    print(name[a], name[b])
for _ in range(q):
    roll = rng.random()
    x = rng.randrange(1, n)
    y = rng.randrange(n)
    if kind == "nested" or roll < 0.4:
        v, steps = x, rng.randint(1, rng.choice([1, 3, 30, 200]))
        while v and steps:
            v = par[v - 1] - 1
            steps -= 1
        y = v
    elif roll < 0.6:
        x, y = rng.randrange(1, min(n, 6)), rng.randrange(min(n, 6))
    while y == x:
        y = rng.randrange(n)
    if rng.random() < 0.5:
        x, y = y, x
    print(name[x], name[y])
