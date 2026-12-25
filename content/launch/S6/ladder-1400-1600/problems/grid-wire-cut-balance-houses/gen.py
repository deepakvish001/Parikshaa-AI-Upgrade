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
if kind in ("startie", "lastleaf", "heavyside", "equalkids", "deephalf"):
    # anti modes: every wire equal, the best wire above the very last pole, a subtree holding more than
    # half, a tie between a later high wire and an earlier one, and the best wire far down a tree
    if kind == "startie":
        up, h = [1] * (n - 1), [hi] * n
    elif kind == "lastleaf":
        up = [rng.randint(1, i - 1) for i in range(2, n)] + [1]
        h = [1000] + [0] * (n - 2) + [1000]
    elif kind == "heavyside":
        # pole 2 carries almost everything; pole 3 below it is nearer to half than any light wire
        up = [1, 2] + [rng.choice([1, 3]) for _ in range(4, n + 1)]
        h = [0, hi, 0] + [rng.randint(0, 2) for _ in range(n - 3)]
    elif kind == "equalkids":
        up = [i // 2 for i in range(2, n + 1)]
        h = [hi] * n
    else:
        up = [rng.randint(max(1, i - 2), i - 1) for i in range(2, n + 1)]
        h = [rng.randint(0, hi) for _ in range(n)]
    print(n)
    print(*h)
    print(*up)
    sys.exit()
print(n)
print(*arr(n, 0, hi))
print(*parents(n, kind))
