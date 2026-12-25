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


# Args: seed n k kind hi. kind: random, binary, deep, star, path; and for the anti group:
#   ties     random tree, only the two values hi and hi-1 and a few zeros (equal riders)
#   sinking  binary tree, riders grow with depth, so the large values are far below
#   hub      one stop under the depot with every other stop as its child
#   wide     every stop hangs from one of the first 50 stops (very many children)
n, k, kind, hi = A[1], A[2], A[3], A[4]
print(n, k)
if kind in ("ties", "sinking", "hub", "wide"):
    if kind == "ties":
        print(*[rng.choice([hi, hi, hi - 1, 0]) for _ in range(n)])
        print(*parents(n))
    elif kind == "sinking":
        print(*[min(hi, i * (hi // n) + rng.randint(0, 3)) for i in range(n)])
        print(*parents(n, "binary"))
    elif kind == "hub":
        print(*arr(n, 0, hi))
        print(*([1] + [2] * (n - 2)))
    else:
        print(*arr(n, 0, hi))
        print(*[rng.randint(1, min(i - 1, 50)) for i in range(2, n + 1)])
    sys.exit(0)
print(*arr(n, 0, hi))
if n > 1:
    print(*parents(n, kind))
