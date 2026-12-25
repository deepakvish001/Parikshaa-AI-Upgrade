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


n, m, kind, worth, ma, mw = A[1:7]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "blobs":
    b = 2 * m
    up = [i - b if (i - 1) % b == 0 else rng.randint((i - 1) // b * b + 1, i - 1) for i in range(2, n + 1)]
elif kind == "tail":
    h = n // 2
    up = [i - 1 if i <= h else rng.randint(h, i - 1) for i in range(2, n + 1)]
else:
    up = parents(n, kind)
a, w = arr(n, 1, ma), arr(n, 1, mw)
if worth == "same":
    a, w = [ma] * n, [mw] * n
elif worth == "low":
    a = arr(n, 1, 3)
elif worth == "deep":
    a = [rng.randint(ma // 2 + 1, ma) if i >= n // 2 else 1 for i in range(n)]
elif worth == "decoy":
    a = [rng.randint(ma // 2 + 1, ma - 1) for _ in range(n)]
    w = [1] * n
    for i in rng.sample(range(n), min(n, 2 * m)):
        a[i], w[i] = ma, mw
print(n, m)
print(*a)
for i in range(2, n + 1):
    print(up[i - 2], w[i - 1])
