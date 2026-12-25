import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, V, kind = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "down":
    a = sorted(arr(n, 1, V), reverse=True)
elif kind == "up":
    a = sorted(arr(n, 1, V))
elif kind == "flat":
    a = [rng.randint(1, V)] * n
elif kind == "saw":
    w = max(2, int(n ** 0.5))
    a = [max(1, V - (i % w) * V // w - rng.randint(0, 1)) for i in range(n)]
elif kind == "hill":
    a = sorted(arr(n // 2, 1, V)) + sorted(arr(n - n // 2, 1, V), reverse=True)
elif kind == "valley":
    a = sorted(arr(n // 2, 1, V), reverse=True) + sorted(arr(n - n // 2, 1, V))
elif kind == "tail":
    a = sorted(arr(n - n // 4, 1, V), reverse=True) + arr(n // 4, 1, V)
else:
    a = arr(n, 1, V)
print(*a)
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("down", "flat", "tail") and rng.random() < 0.6:
        l, r = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    print(l, r)
