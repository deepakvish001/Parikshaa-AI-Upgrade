import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind = A[1], A[2]
big = 9 if n <= 10 else 10**6
w = arr(n, 1, big)
g = [rng.randint(1, x) for x in w]
if kind == "path":
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "broom":
    half = n // 2
    par = list(range(1, half)) + [max(1, half)] * (n - max(1, half))
elif kind == "binary":
    par = parents(n, "binary")
else:
    par = parents(n, "deep" if kind == "deep" else "random")
if kind == "same":
    w = [big] * n
    g = [(big + 1) // 2] * n
elif kind == "flat":
    g = w[:]
elif kind == "thin":
    g = [1] * n
elif kind == "fold":
    w = arr(n, big // 2 + 1, big)
    g = [x if rng.random() < 0.5 else 1 for x in w]
elif kind == "heavy":
    w = [big] * n
    g = [big] * n
label = perm(n)
ww = [0] * n
gg = [0] * n
for i in range(n):
    ww[label[i] - 1] = w[i]
    gg[label[i] - 1] = g[i]
print(n)
for x, y in zip(ww, gg):
    print(x, y)
for i, p in enumerate(par):
    a, b = label[i + 1], label[p - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
