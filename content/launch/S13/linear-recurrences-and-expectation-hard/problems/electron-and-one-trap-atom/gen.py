import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, b, where, top = A[1], A[2], A[3], A[4], A[5]
w = []
for i in range(1, n + 1):
    row = arr(2 * b, 0, top)
    if kind == "one":
        row = [1] * (2 * b)
    elif kind == "right":
        row = arr(b, 0, 1) + arr(b, top // 2, top)
    elif kind == "left":
        row = arr(b, top // 2, top) + arr(b, 0, 1)
    elif kind == "near":
        # only steps of 1, although b allows more
        row = [0] * (2 * b)
    elif kind == "far":
        # the longest hops are much stronger
        row = [0] * (2 * b)
        row[0] = row[-1] = top
    elif kind == "trap":
        # pushed to the middle
        row = arr(b, 0, 1) + arr(b, top // 2, top)
        if 2 * i > n:
            row.reverse()
    elif kind == "oneway":
        # long hops go to the right only
        row = [0] * b + arr(b, 0, top)
    row[b - 1] = max(1, row[b - 1]) if kind != "near" else rng.randint(1, top)
    row[b] = max(1, row[b]) if kind != "near" else rng.randint(1, top)
    w.append(row)
s = {"first": 1, "last": n, "middle": (n + 1) // 2}.get(where) or rng.randint(1, n)
print(n, b, s)
for row in w:
    print(*row)
