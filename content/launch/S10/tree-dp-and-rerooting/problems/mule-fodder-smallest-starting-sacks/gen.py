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


n, shape, mode = A[1], A[2], A[3]
if shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif shape == "comb":
    up = [i - 1 if i <= (n + 1) // 2 else i - (n + 1) // 2 for i in range(2, n + 1)]
elif shape == "spider":
    up = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
else:
    up = parents(n, shape)
eat = arr(max(0, n - 1), 1, 9)
gift = arr(n, 0, 18)
if mode == "poor":
    gift = arr(n, 0, 2)
elif mode == "trap":
    gift = [0] * n
    for i in range(1, n):
        if rng.random() < 0.55:
            gift[i] = rng.randint(eat[i - 1], 2 * eat[i - 1] + 1)
elif mode == "rich":
    gift = arr(n, 10, 40)
elif mode == "big":
    eat = arr(max(0, n - 1), 1, 1000000)
    gift = arr(n, 0, 2000000)
elif mode == "maxloss":
    eat = [1000000] * max(0, n - 1)
    gift = [0] * n
elif mode == "maxgain":
    eat = [1000000] * max(0, n - 1)
    gift = [2000000] * n
elif mode == "late":
    eat = [1000000] * max(0, n - 1)
    gift = [1999999 + (i % 2) for i in range(n)]
    gift[0] = 0
elif mode == "mixed":
    eat = arr(max(0, n - 1), 1, 100000)
    gift = [rng.randint(0, 2000000) if rng.random() < 0.3 else 0 for _ in range(n)]
print(n)
print(*gift)
if n > 1:
    print(*up)
    print(*eat)
