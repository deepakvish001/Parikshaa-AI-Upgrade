import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, width, top, kind, pct = A[1], A[2], A[3], A[4], A[5]
if kind == "equal":
    a = [top] * n
elif kind == "two":
    a = [rng.choice([0, top]) for _ in range(n)]
elif kind == "straddle":
    a = []
    while len(a) < n:
        x = rng.randint(top // 2, max(top // 2, top - 1))
        h = width // 2
        a += [x] * (width - h) + [min(top, x + 1)] * width + [x] * h
        a += [rng.randint(0, top // 4)] * rng.randint(0, 2)
    a = a[:n]
elif kind == "sorted":
    a = sorted(arr(n, 0, top))
elif kind == "rare":
    a = [rng.randint(1, top) if rng.random() < 0.2 else 0 for _ in range(n)]
elif kind == "blocks":
    a = []
    while len(a) < n:
        a += [rng.choice([1, 2, 3]) * top // 3] * rng.randint(1, 2 * width)
    a = a[:n]
else:
    a = arr(n, 0, top)
print(n, width, max(1, sum(a) * pct // 100))
print(*a)
