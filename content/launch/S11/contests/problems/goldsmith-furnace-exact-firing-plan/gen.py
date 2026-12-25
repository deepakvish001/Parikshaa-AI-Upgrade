import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
k = lo = hi = c = None
if kind == "small":
    lo = rng.randint(1, 3)
    hi = rng.randint(lo, lo + 3)
    c = rng.randint(0, 2)
    k = rng.randint(1, max(1, (n + c) // (lo + c)))
    v = arr(n, -9, 9)
elif kind == "ties":
    lo, hi, c = 1, rng.randint(1, 4), rng.randint(0, 2)
    k = rng.randint(1, max(1, (n + c) // (1 + c)))
    v = [rng.choice([-1, 0, 1, 1]) for _ in range(n)]
elif kind == "bad":
    lo = rng.randint(1, 2)
    hi = rng.randint(lo, 4)
    c = rng.randint(0, 2)
    k = max(1, (n + c) // (lo + c) - rng.randint(0, 1))
    v = arr(n, -9, 2)
elif kind == "none":
    lo, hi, c = rng.randint(2, 3), 4, rng.randint(1, 3)
    k = (n + c) // (lo + c) + 1
    k = min(k, n)
    v = arr(n, -9, 9)
elif kind == "random":
    lo, hi, c, k = A[3], A[4], A[5], A[6]
    v = arr(n, -10000, 10000)
elif kind == "low":
    lo, hi, c, k = A[3], A[4], A[5], A[6]
    v = arr(n, -10000, -1)
elif kind == "high":
    lo, hi, c, k = A[3], A[4], A[5], A[6]
    v = [10000] * n
elif kind == "waves":
    lo, hi, c, k = A[3], A[4], A[5], A[6]
    v = [rng.randint(5000, 10000) if (i // 7) % 2 == 0 else -rng.randint(5000, 10000) for i in range(n)]
hi = min(hi, n)
lo = min(lo, hi)
c = min(c, n)
k = max(1, min(k, n))
print(n, k, lo, hi, c)
print(*v)
