import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, w, c, kind = A[1], A[2], A[3], A[4], A[5]
best = arr(n, 1, top)
weight = arr(n, 1, w)
change = arr(n - 1, 0, c)
if kind == "equal":
    weight = [w] * n
    change = [c] * (n - 1)
elif kind == "alt":
    best = [top - rng.randint(0, top // 10) if i % 2 else 1 + rng.randint(0, top // 10) for i in range(n)]
elif kind == "up":
    best.sort()
elif kind == "down":
    best.sort(reverse=True)
elif kind == "slow":
    change = arr(n - 1, max(0, c - 1), c)
    weight = [1 if rng.random() < 0.9 else w for _ in range(n)]
elif kind == "walk":
    x = top // 2
    best = []
    for _ in range(n):
        x = min(top, max(1, x + rng.randint(-1 - top // 50, 1 + top // 50)))
        best.append(x)
elif kind == "waves":
    size = max(2, n // 6)
    best = [top - rng.randint(0, top // 5) if i // size % 2 else rng.randint(1, 1 + top // 5) for i in range(n)]
elif kind == "free":
    change = [0 if rng.random() < 0.5 else x for x in change]
print(n)
print(*best)
print(*weight)
if n > 1:
    print(*change)
