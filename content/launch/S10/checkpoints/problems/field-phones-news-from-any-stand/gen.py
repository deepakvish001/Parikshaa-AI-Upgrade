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


n, kind, top = A[1], A[2], A[3]
if kind == "path":
    par = parents(n, "path")
elif kind == "star":
    par = parents(n, "star")
elif kind == "binary":
    par = parents(n, "binary")
elif kind == "deep":
    par = parents(n, "deep")
elif kind == "broom":
    par = [i - 1 if i <= n // 2 else max(1, n // 2) for i in range(2, n + 1)]
elif kind == "hubs":
    k = max(1, int(n ** 0.5))
    par = [i - 1 if i <= k else rng.randint(1, k) for i in range(2, n + 1)]
elif kind == "comb":
    par = [max(1, i - 2) if i % 2 else max(1, i - 1) for i in range(2, n + 1)]
else:
    par = parents(n, "random")
name = perm(n)
if top == 0:
    d = [0] * n
else:
    d = [rng.choice([0, 0, 1, top]) if rng.random() < 0.5 else rng.randint(0, top) for _ in range(n)]
print(n)
print(*d)
pairs = [(name[p - 1], name[i - 1]) for i, p in zip(range(2, n + 1), par)]
rng.shuffle(pairs)
for a, b in pairs:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
