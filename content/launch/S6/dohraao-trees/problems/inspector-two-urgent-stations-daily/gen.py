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


# Args: seed n kind hi. kind: random, binary, deep, star, path; and for the anti group:
#   ties    random tree with urgencies 1..3 only, so the smaller number rule decides often
#   buried  stations under a low station have the high urgencies
#   heavy   binary tree, every urgency equal to hi (the total passes 32 bits)
#   comb    a long line of low urgency with a high urgency tooth at each step
n, kind, hi = A[1], A[2], A[3]
print(n)
if kind in ("ties", "buried", "heavy", "comb"):
    if kind == "ties":
        print(*arr(n, 1, 3))
        print(*parents(n))
    elif kind == "buried":
        print(*[rng.randint(1, 5) if i < n // 2 else rng.randint(hi - 100, hi) for i in range(n)])
        print(*parents(n))
    elif kind == "heavy":
        print(*([hi] * n))
        print(*parents(n, "binary"))
    else:
        print(*[rng.randint(1, 10) if i % 2 == 0 else rng.randint(hi - 100, hi) for i in range(1, n + 1)])
        # even numbers form the line 1-2-4-6-..., each odd number is a tooth on it
        print(*[1 if i <= 3 else (i - 2 if i % 2 == 0 else i - 3) for i in range(2, n + 1)])
    sys.exit(0)
print(*arr(n, 1, hi))
if n > 1:
    print(*parents(n, kind))
