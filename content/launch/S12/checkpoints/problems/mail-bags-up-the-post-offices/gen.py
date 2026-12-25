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


n, kind = A[1], A[2]
if kind == "path":
    p = list(range(1, n))
elif kind == "star":
    p = [1] * (n - 1)
else:
    p = parents(n, "random")
small = n <= 8
top = 4 if small else 10**9
if kind == "bigk":
    k = 10**9
    a = arr(n, 0, top)
elif kind == "one":
    k = 1
    a = arr(n, 0, top)
elif kind == "path" or kind == "star":
    k = rng.randint(1, 4) if small else rng.randint(2, 10**6)
    a = arr(n, 0, top)
elif kind == "equal":
    k = rng.randint(1, 3) if small else 7
    a = [rng.randint(1, top)] * n
elif kind == "full":
    k = rng.randint(2, 4) if small else 10**9 - 1
    a = [k if small else 10**9 - 1 - (rng.random() < 0.5) for _ in range(n)]
else:
    k = rng.randint(1, 4) if small else rng.randint(1, 10**6)
    a = arr(n, 0, top)
if not small and kind == "lost":
    depth = [0] * n
    for i in range(1, n):
        depth[i] = depth[p[i - 1] - 1] + 1
    odds = [i for i in range(n) if depth[i] % 2]
    if len(odds) % 2:
        a[odds.pop()] = 0
    for x, y in zip(odds[::2], odds[1::2]):
        a[y] = a[x]
print(n, k)
if n > 1:
    print(*p)
print(*a)
