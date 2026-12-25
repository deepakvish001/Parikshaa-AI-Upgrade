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


# Args: seed n top kind
# kind "random", "path", "star", "binary", "deep": tree shape, sizes from 1 to top.
# kind "flat": a star where every folder holds top MB, so all moves are equally good.
# kind "half": folder 2 holds just over half and its child 3 just under, an exact tie.
# kind "over": the best folder holds far more than half; all others are tiny.
n, top, kind = A[1], A[2], A[3]
if kind == "flat":
    up, size = parents(n, "star"), [top] * n
elif kind == "half":
    # folders 3..n form one branch worth h; the top holds h and folder 2 holds 1
    up = [1, 2] + [rng.randint(3, i - 1) for i in range(4, n + 1)]
    low = arr(n - 2, 1, top // n)
    size = [sum(low), 1] + low
elif kind == "over":
    up = [1] + [2] * (n - 2)
    size = [5, top] + [1] * (n - 2)
else:
    up, size = parents(n, kind), None
print(n)
print(*up)
print(*(size if size else arr(n, 1, top)))
