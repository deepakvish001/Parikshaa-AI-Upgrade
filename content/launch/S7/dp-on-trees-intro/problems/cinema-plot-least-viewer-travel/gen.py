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


n, kind, pct = A[1], A[2], A[3]
print(n)
print(*arr(n, 0, 100 if n > 40 else 9))
plot = [1 if rng.randint(1, 100) <= pct else 0 for _ in range(n)]
plot[rng.randrange(n)] = 1
print(*plot)
if n > 1:
    print(*parents(n, kind))
    print(*arr(n - 1, 1, 100 if n > 40 else 9))
