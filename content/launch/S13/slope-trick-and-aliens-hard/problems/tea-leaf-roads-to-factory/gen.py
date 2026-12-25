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


n, top, rich, cost, kind, tree = A[1], A[2], A[3], A[4], A[5], A[6]
if tree == "comb":
    up = [i // 2 * 2 - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif tree == "brush":
    up = [i - 1 if i <= n // 2 else rng.randint(1, n // 2) for i in range(2, n + 1)]
else:
    up = parents(n, tree)
up = [0, 0] + up
stock = arr(n + 1, 0, top)
price = arr(n + 1, 0, rich)
toll = arr(n + 1, 0, cost)
if kind == "equal":
    stock = [top] * (n + 1)
    price = [rich] * (n + 1)
if kind == "loss":
    price = [rng.randint(0, 1 + cost) for _ in range(n + 1)]
avail, forced = stock[:], [0] * (n + 1)
low, high = [0] * (n + 1), [0] * (n + 1)
for v in range(n, 1, -1):
    a, f = min(avail[v], 10**6), min(forced[v], 10**6)
    if kind == "floors" or kind == "loss":
        lo = rng.randint(f, a) if rng.random() < 0.6 else f
        hi = min(10**6, a + rng.randint(0, 3))
    elif kind == "caps":
        lo = rng.randint(0, f)
        hi = rng.randint(f, max(f, min(a, f + 1 + 3 * top)))
    elif kind == "exact":
        lo = hi = rng.randint(f, a)
    elif kind == "open":
        lo, hi = 0, 10**6
    else:
        lo = rng.randint(0, a) if rng.random() < 0.3 else 0
        hi = min(10**6, max(lo, f, rng.randint(0, a + 2)))
    if kind == "bad" and v == 2 + n // 3:
        lo, hi = a + 1, a + 5
        a = lo
    low[v], high[v] = lo, hi
    avail[up[v]] += min(a, hi)
    forced[up[v]] += max(lo, f)
print(n)
print(*stock[1:])
print(*price[1:])
for v in range(2, n + 1):
    print(up[v], toll[v], low[v], high[v])
