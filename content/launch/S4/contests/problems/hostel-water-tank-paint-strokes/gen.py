import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "rand":
    h = arr(n, 0, top)
elif kind == "high":
    h = arr(n, max(0, top - max(1, top // 4)), top)
elif kind == "equal":
    h = [top] * n
elif kind == "zigzag":
    h = [top if i % 2 else 0 for i in range(n)]
elif kind == "zigzag_up":
    h = [top if i % 2 else top // 2 for i in range(n)]
elif kind == "hill":
    peak = rng.randrange(n)
    h = []
    for i in range(n):
        gap = min((i - peak) % n, (peak - i) % n)
        h.append(max(0, top - gap * max(1, top // (n + 1))))
elif kind == "wrap":
    h = [0] * n
    for i in range(-(n // 3), n // 3 + 1):
        h[i % n] = top
elif kind == "one":
    h = [0] * n
    h[rng.randrange(n)] = top
elif kind == "zero":
    h = [0] * n
else:
    h = arr(n, 0, top)
    h[rng.randrange(n)] = 0
print(n)
print(*h)
