import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, k, kind, mode = A[1], A[2], A[3], A[4]
if kind == "star":
    par = [1] * (n - 1)
elif kind == "path":
    par = list(range(1, n))
elif kind == "comb":
    par = [max(1, i - 2) for i in range(2, n + 1)]
else:
    par = parents(n, kind)
if mode == "mix":
    a = arr(n, -1000, 1000)
elif mode == "small":
    a = arr(n, -2, 2)
elif mode == "neg":
    a = arr(n, -1000, -1)
elif mode == "pos":
    a = arr(n, 1, 1000)
elif mode == "same":
    a = [1000] * n
elif mode == "zero":
    a = [0] * n
else:
    a = [rng.choice([-1000, 1000]) for _ in range(n)]
if k < 0:
    k = rng.randint(0, n)
print(n, k)
print(*a)
if n > 1:
    print(*par)
