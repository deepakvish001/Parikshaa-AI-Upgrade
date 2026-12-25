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


n, ropes, kind, values, top = A[1:6]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "spider":
    legs = max(2, int(n ** 0.5))
    up = [1 if i <= legs + 1 else i - legs for i in range(2, n + 1)]
elif kind == "hang":
    # a long line with a full binary part at its end
    h = n // 2
    up = [i - 1 if i <= h else h - 1 + (i - h + 1) // 2 for i in range(2, n + 1)]
elif kind == "three":
    up = [(i + 1) // 3 for i in range(2, n + 1)]
else:
    up = parents(n, kind)
a = arr(n, 1, top)
if values == "same":
    a = [top] * n
elif values == "leaf":
    kids = [0] * (n + 1)
    for p in up:
        kids[p] += 1
    a = [rng.randint(max(1, top // 2), top) if kids[i + 1] == 0 else 1 for i in range(n)]
elif values == "down":
    a = [max(1, top - i) for i in range(n)]
elif values == "up":
    a = [max(1, top - n + i) for i in range(n)]
elif values == "few":
    a = [top if rng.randint(1, 4) == 1 else 1 for i in range(n)]
print(n, ropes)
print(*a)
print(*up)
