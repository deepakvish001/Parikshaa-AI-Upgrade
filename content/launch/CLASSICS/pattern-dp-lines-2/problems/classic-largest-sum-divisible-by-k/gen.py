import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
M = 10**9
if kind == "random":
    a = arr(n, 1, 30)
elif kind == "big":
    a = [rng.randint(M - 1000, M) for _ in range(n)]
elif kind == "max":
    a = [M] * n
elif kind == "multiples":
    a = [k * rng.randint(1, 9) for _ in range(n)]
elif kind == "same":
    x = k * rng.randint(0, 5) + rng.randint(1, max(1, k - 1))
    a = [x] * n
elif kind == "twodrop":
    top = (M - 1) // k - 1
    a = [k * rng.randint(top // 2, top) for _ in range(n)]
    for i in rng.sample(range(n), min(2, n)):
        a[i] = k * rng.randint(1, 3) + 1
elif kind == "few":
    a = [rng.choice([1, 2, k + 1]) for _ in range(n)]
else:
    a = arr(n, 1, M)
print(n, k)
print(*a)
