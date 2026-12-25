import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
limit = rng.randint(0, 4)
k = rng.randint(0, 3)
if kind == "flat":
    h = [rng.randint(-1, 1)] * n
    limit = 0
    k = rng.randint(1, 3)
elif kind == "up":
    start = rng.randint(-5, 5)
    h = [start + i * 2 for i in range(n)]
    limit = rng.choice([1, 2])
elif kind == "early":
    h = [(i % 2) * 10 for i in range(n)]
    limit = 3
    k = rng.randint(1, 2)
elif kind == "none":
    h = [-i for i in range(n)]
    k = rng.randint(1, 5)
elif kind == "zero":
    h = arr(n, -5, 5)
    k = 0
elif kind == "all":
    h = arr(n, -10, 10)
    k = 100000
elif kind == "huge":
    h = [big if i % 2 else -big for i in range(n)]
    limit = rng.choice([2 * big - 1, 2 * big])
    k = rng.randint(1, 20000)
elif kind == "late":
    h = [0] * n
    if n >= 2:
        h[-1] = big
    limit = 5
    k = 1
else:
    h = arr(n, -5, 5)
print(n, limit, k)
print(*h)
