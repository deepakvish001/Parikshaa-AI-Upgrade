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


n, kind, style = A[1], A[2], A[3]
if kind == "path":
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "spider":
    par = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
elif kind == "broom":
    half = max(1, n // 2)
    par = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "twostars":
    par = [1 if i <= max(2, n // 2) else 2 for i in range(2, n + 1)]
elif kind == "caterpillar":
    half = max(1, n // 2)
    par = [i - 1 if i <= half else rng.randint(1, half) for i in range(2, n + 1)]
else:
    par = parents(n, kind)
depth = [0] * (n + 1)
for i, p in enumerate(par, 2):
    depth[i] = depth[p] + 1
if style == "flat":
    h = [5] * n
elif style == "two":
    h = arr(n, 0, 1)
elif style == "three":
    h = arr(n, 0, 2)
elif style == "wide":
    h = arr(n, 0, 1000)
elif style == "zigzag":
    h = [depth[i] % 2 * 1000 for i in range(1, n + 1)]
elif style == "broken":
    h = [depth[i] % 2 * 10 for i in range(1, n + 1)]
    for _ in range(max(1, n // 20)):
        h[rng.randrange(n)] = rng.choice([0, 5, 10])
elif style == "rising":
    h = [min(1000, depth[i]) for i in range(1, n + 1)]
elif style == "low-hub":
    h = [0 if i == 1 else 1 + i % 900 for i in range(1, n + 1)]
else:
    h = [500 if i == 1 else rng.choice([499, 501]) for i in range(1, n + 1)]
print(n)
print(*h)
if n > 1:
    print(*par)
