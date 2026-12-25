import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, lo, hi, mode = A[1], A[2], A[3], A[4], A[5]
if lo < 0:
    lo = rng.randint(1, max(1, n // 3))
if hi < 0:
    hi = rng.randint(lo, n)
hi = max(hi, lo)
if k < 0:
    k = rng.randint(1, max(1, n // lo))
if mode == "mix":
    a = arr(n, -1000, 1000)
elif mode == "small":
    a = arr(n, -2, 2)
elif mode == "bits":
    a = [rng.choice([-1, 0, 1]) for _ in range(n)]
elif mode == "neg":
    a = arr(n, -1000, -1)
elif mode == "pos":
    a = arr(n, 1, 1000)
elif mode == "same":
    a = [1000] * n
elif mode == "zero":
    a = [0] * n
elif mode == "alt":
    a = [1000 if i % 2 == 0 else -1000 for i in range(n)]
else:
    a = [1 if (i // 3) % 2 == 0 else -1 for i in range(n)]
print(n, k, lo, hi)
print(*a)
