import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**6
lo, hi = sorted([rng.randint(-2, 2), rng.randint(-2, 2)])
up, down = rng.randint(1, 4), rng.randint(1, 4)
a = [rng.randint(-6, 6) for _ in range(n)]
if kind == "exact":
    hi = lo
elif kind == "rise":
    lo, hi = 1, 2
elif kind == "heavy":
    up, down = rng.choice([(100, 1), (1, 100), (100, 99)])
elif kind == "equal":
    a = [rng.randint(-3, 3)] * n
elif kind == "loose":
    lo, hi = -2, 2
elif kind == "huge":
    lo, hi = sorted([rng.randint(-10000, 10000), rng.randint(-10000, 10000)])
    up, down = rng.randint(1, 100), rng.randint(1, 100)
    a = [rng.randint(-big, big) for _ in range(n)]
elif kind == "over":
    lo, hi, up, down = 0, 0, 100, 100
    a = [big if i % 2 else -big for i in range(n)]
elif kind == "falling":
    lo, hi, up, down = 10000, 10000, 100, 100
    a = [-i for i in range(n)]
elif kind == "narrow":
    lo, hi, up, down = -1, 1, rng.randint(50, 100), rng.randint(50, 100)
    a = [big - 20 * i if i < n // 2 else -big + 20 * i for i in range(n)]
elif kind == "keep":
    lo, hi, up, down = -3, 10000, 7, 9
    a = [i for i in range(n)]
elif kind == "sorted":
    lo, hi, up, down = 1, 5, 3, 2
    a = sorted((rng.randint(-big, big) for _ in range(n)), reverse=True)
print(n, lo, hi, up, down)
print(*a)
