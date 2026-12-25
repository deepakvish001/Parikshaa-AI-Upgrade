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


n, kind = A[1], A[2]
top = A[3] if len(A) > 3 else 10**6
shape = kind if kind in ("path", "star", "binary", "deep") else "random"
up = parents(n, shape)
if kind == "full" or kind == "star":
    m = n // 2
elif kind == "one":
    m = 1
elif kind == "path":
    m = n // 2
else:
    m = rng.randint(1, n // 2)
print(n, m)
for p in up:
    print(p, top if kind == "star" else rng.randint(1, top))
