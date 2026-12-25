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


kind, n, q = A[1], A[2], A[3]
names = perm(n)
if kind == "path":
    up = parents(n, "path")
elif kind == "star":
    up = parents(n, "star")
elif kind == "binary":
    up = parents(n, "binary")
elif kind in ("broom", "ends"):
    up = [i - 1 if i <= n // 2 + 1 else (n // 2 + 1 if i % 2 else 1) for i in range(2, n + 1)]
    if kind == "ends":
        up = parents(n, "path")
else:
    up = parents(n, "random")
edges_out = [(names[p - 1], names[i - 1]) for i, p in zip(range(2, n + 1), up)]
rng.shuffle(edges_out)
base = rng.choice([0, 10**9 - 2 * n - 5]) if kind != "ends" else 10**9 - n
print(n, q)
for u, v in edges_out:
    print(u, v)
spread = min(n, 4) if n < 100 else 3
for i in range(q):
    if kind == "ends":
        a, b, c, d = names[0], names[-1], names[-1], names[0]
        if i % 4 == 1:
            c, d = d, c
        s1 = base - rng.randint(0, 2)
        s2 = base - rng.randint(0, 2)
    else:
        a, b, c, d = (names[rng.randrange(n)] for _ in range(4))
        if rng.random() < 0.25:
            c, d = b, a
        elif rng.random() < 0.15:
            c, d = a, b
        s1 = base + rng.randint(0, spread)
        s2 = base + rng.randint(0, spread)
        if n > 100 and rng.random() < 0.5:
            s2 = base + rng.randint(0, n // 2)
    print(s1, a, b, s2, c, d)
