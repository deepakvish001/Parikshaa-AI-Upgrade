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


n, kind, big = A[1], A[2], A[3]
if kind in ("random", "path", "star", "binary", "deep"):
    ps = parents(n, kind) if n > 1 else []
else:
    ps = list(range(1, n))
print(n)
for i in range(1, n + 1):
    p = 0 if i == 1 else ps[i - 2]
    a = rng.randint(0, big)
    c = rng.randint(0, big)
    k = rng.randint(0, n)
    if rng.random() < 0.4:
        k = rng.randint(0, min(n, 2))
    if kind == "trap":
        a = big
        c = 1 if i > n // 2 else big // 1000
        k = n if i > n - n // 4 else (i % 3)
    if kind == "survive":
        a = big
        c = 1
        k = n
    if kind == "full":
        a = c = big
        k = 0
    print(p, a, c, k)
