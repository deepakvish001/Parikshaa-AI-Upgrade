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


n, q, kind, how = A[1], A[2], A[3], A[4]
if kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "spider":
    up = [1 if i <= 4 else i - 3 for i in range(2, n + 1)]
else:
    up = parents(n, kind)
name = perm(n)
tree = [(name[i + 1], name[p - 1]) for i, p in enumerate(up)]
rng.shuffle(tree)
print(n, q)
for u, v in tree:
    print(u, v)
kids = [[] for _ in range(n + 1)]
for i, p in enumerate(up):
    kids[p].append(i + 2)
for j in range(q):
    if how == "near":
        a = rng.randint(2, n)
        b = up[a - 2]
        for _ in range(rng.randint(1, 2)):
            steps = kids[b] + ([up[b - 2]] if b > 1 else [])
            b = rng.choice(steps)
        if a == b:
            b = up[a - 2]
    elif how == "beads":
        i = (2 * j) % (n - 2 if n > 2 else 1) + 1
        a, b = i, min(n, i + 2)
        if a == b:
            a = 1
    elif how == "ends":
        a, b = n, 1 + (j % 3 if n > 4 else 0)
    elif how == "grow":
        a, b = 1, min(n, 2 + j % (n - 1))
    else:
        a, b = rng.sample(range(1, n + 1), 2)
    if rng.random() < 0.5:
        a, b = b, a
    print(name[a - 1], name[b - 1])
