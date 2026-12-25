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


n, tree, top, wide, kind = A[1:6]
make, need, lane = arr(n, 0, top), arr(n, 0, top), arr(n, 0, wide)
if kind == "head":
    # only laboratories near the top make beads
    make = [rng.randint(0, top) if i < max(1, n // 4) else 0 for i in range(n)]
elif kind == "alternate":
    # makers and users in turn, so that both sides mix along every path
    make = [x if i % 2 == 0 else x // 5 for i, x in enumerate(make)]
    need = [x if i % 2 == 1 else x // 5 for i, x in enumerate(need)]
elif kind == "zero":
    lane = [x if rng.random() < 0.4 else 0 for x in lane]
elif kind == "full":
    make, need, lane = [top] * n, [top] * n, [wide] * n
elif kind == "far":
    # beads are made at the top, used at the bottom, helpers in the middle
    make = [top * (i < n // 3) for i in range(n)]
    need = [top * (i >= 2 * n // 3) for i in range(n)]
elif kind == "spread":
    need = [x // max(1, n // 10) for x in need]
    make = [x if rng.random() < 0.1 else x // n for x in make]
print(n)
if n > 1:
    print(*parents(n, tree))
print(*make)
print(*need)
print(*lane)
