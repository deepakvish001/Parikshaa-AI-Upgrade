import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind, V = A[1], A[2], A[3], A[4]
W = 20 if n <= 60 else 10**9
if n <= 60:
    h = arr(n, 1, V)
else:
    h = arr(n, 1, 10**9)
paths = []
if n > 1:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    if kind == "flat":
        h = [7] * n
    if kind in ("mountain", "far"):
        peak = n // 2
        tops = sorted(arr(n, 1, V if n <= 60 else 10**9))
        for i, x in enumerate(order):
            h[x - 1] = tops[min(i, n - 1 - i) * 2 if min(i, n - 1 - i) * 2 < n else n - 1]
    if kind == "valley":
        h[0] = h[n - 1] = max(h)
    if kind == "line":
        h = [i + 1 for i in range(n)]
    for i in range(m):
        if kind == "line" and i < n - 1:
            u, v = i + 1, i + 2
        elif i < n - 1 and kind != "cut":
            u, v = order[i], order[i + 1]
        else:
            u, v = rng.sample(range(1, n + 1), 2)
        w = rng.randint(1, W)
        if kind in ("far", "line"):
            w = rng.randint(10**9 - 1000, 10**9)
        paths.append((u, v, w))
    if kind not in ("line",):
        rng.shuffle(paths)
if n <= 60:
    T = rng.randint(1, W * n)
    if kind == "zero":
        T = rng.randint(0, 5)
else:
    T = 10**14 if kind in ("flat", "far", "line", "random") else rng.randint(10**9, 5 * 10**10)
print(n, len(paths), T)
print(*h)
for p in paths:
    print(*p)
