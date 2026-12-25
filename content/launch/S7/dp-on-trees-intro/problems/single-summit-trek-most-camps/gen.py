# Args: seed n kind(climb|path|star|binary|deep|random|flat|valley|slant|peak) hi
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


n, kind, hi = A[1], A[2], A[3]

if kind in ("flat", "valley", "slant", "peak"):
    k = n // 3
    if kind == "flat":  # equal heights never climb
        h, p = [hi] * n, parents(n, "deep")
    elif kind == "valley":  # two long arms that both rise from camp 1
        p = [1 if i == n // 2 + 1 else i - 1 for i in range(2, n + 1)]
        h = [1] + list(range(2, n // 2 + 1)) + list(range(2, n - n // 2 + 2))
    elif kind == "slant":  # one path: up, then down, summit off the root
        p = parents(n, "path")
        h = [i + 1 if i <= 2 * k else 4 * k - i + 1 + hi for i in range(n)]
    else:  # summit deep in the tree with two falling arms below it
        p = [k if i == 2 * k + 1 else i - 1 for i in range(2, n + 1)]
        h = [i + 1 for i in range(k)] + [k - j for j in range(1, k + 1)] + [k - j for j in range(1, n - 2 * k + 1)]
        h = [x + n for x in h]
    print(n)
    print(*h)
    print(*p)
    sys.exit()
print(n)
if kind == "climb":
    print(*range(1, n + 1))
    if n > 1:
        print(*range(1, n))
else:
    print(*arr(n, 1, hi))
    if n > 1:
        print(*parents(n, kind))
