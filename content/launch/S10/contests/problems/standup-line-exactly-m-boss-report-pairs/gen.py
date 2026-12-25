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


kind, top, how = A[1], A[2], A[3]
n = top if A[4] == "max" else rng.randint(1, top)
if kind == "spider":
    legs = rng.randint(3, 6)
    p = [1 if i - legs < 2 else i - legs for i in range(2, n + 1)]
elif kind == "broom":
    half = n // 2
    p = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "doublestar":
    p = [1 if i == 2 else rng.choice([1, 2]) for i in range(2, n + 1)]
elif kind == "caterpillar":
    spine = max(1, n // 3)
    p = [i - 1 if i <= spine else rng.randint(1, spine) for i in range(2, n + 1)]
else:
    p = parents(n, kind) if n > 1 else []
if how == "zero":
    m = 0
elif how == "low":
    m = rng.randint(0, min(2, n - 1))
elif how == "top":
    m = n - 1
elif how == "one":
    m = min(1, n - 1)
elif how == "mid":
    m = rng.randint(n // 5, max(n // 5, n // 2)) if n > 1 else 0
else:
    m = rng.randint(0, n - 1)
print(n, m)
print(*p)
