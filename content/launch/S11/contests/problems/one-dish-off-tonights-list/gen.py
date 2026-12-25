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


n, k, kind, w = A[1], A[2], A[3], A[4]
print(n, k)
print(*parents(n, kind))
if w == "eq":
    print(*([7] * (n - 1)))
elif w == "big":
    print(*arr(n - 1, 999999000, 10**9))
else:
    print(*arr(n - 1, 1, 4 if w == "small" else 1000))
print(*[x + 1 for x in rng.sample(range(n), k)])
