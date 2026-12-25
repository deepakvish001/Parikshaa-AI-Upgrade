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


n, kind, mode = A[1], A[2], A[3]
if mode == "tiny":
    a = arr(n, 1, max(2, n // 2 + 2))
elif mode == "same":
    a = arr(n, 7, 8)
elif mode == "spread":
    a = arr(n, 1, 2 * n + 2)
elif mode == "evens":
    a = [2 * v for v in perm(n)]
elif mode == "huge":
    a = arr(n, 10**9 - 2 * n, 10**9)
elif mode == "up":
    a = list(range(1, n + 1))
elif mode == "down":
    a = list(range(n, 0, -1))
else:
    a = perm(n)
print(n)
print(*a)
if n > 1:
    if kind == "comb":
        print(*[max(1, i - 2) if i % 2 else max(1, i - 1) for i in range(2, n + 1)])
    else:
        print(*parents(n, kind))
