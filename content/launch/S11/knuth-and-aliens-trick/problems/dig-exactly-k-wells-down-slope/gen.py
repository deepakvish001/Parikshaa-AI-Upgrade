import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "tight":
    xs = list(range(1, n + 1))
elif kind == "far":
    xs = list(range(100000 - n + 1, 100001))
else:
    top = max(n, 30) if n <= 100 else 100000
    xs = sorted(rng.sample(range(1, top + 1), n))
if k < 0:
    k = rng.randint(1, n)
ws = arr(n, 1, 10)
ds = arr(n, 0, 1000000000 if n > 100 else 60)
if kind == "free":
    ds = [0] * n
elif kind == "dear":
    ds = [1000000000] * n
elif kind == "same" or kind == "tight":
    ws = [1] * n
    ds = [1] * n
elif kind == "far":
    ws = [10] * n
    ds = [1000000000] * n
elif kind == "cheaphead":
    ds = [rng.randint(0, 100000) for _ in range(n)]
    ds[0] = 1000000000
elif kind == "rising":
    ds = [min(10**9, i * 20000) for i in range(n)]
print(n, k)
for i in range(n):
    print(xs[i], ws[i], ds[i])
