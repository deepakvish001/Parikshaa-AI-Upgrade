import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    gap = rng.randint(1, 6)
    p = sorted(arr(n, 0, 20))
    v = arr(n, 1, 4)
elif kind == "pile":
    gap = rng.randint(1, 6)
    p = [rng.randint(0, 9)] * n
    v = arr(n, 1, 4)
elif kind == "fine":
    gap = rng.randint(1, 3)
    p = [3 * i + rng.randint(0, 0) for i in range(n)]
    v = arr(n, 1, 5)
elif kind == "cluster":
    gap = rng.randint(4, 9)
    mid = n // 3
    p = sorted([i * 40 for i in range(mid)] + [mid * 40 + rng.randint(0, 2) for _ in range(n - 2 * mid)] + [mid * 80 + i * 40 for i in range(mid)])
    v = arr(n, 1, 3)
elif kind == "slowfast":
    gap = rng.randint(1, 9)
    p = sorted(arr(n, 0, 15))
    v = [rng.choice([1, 1000]) for _ in range(n)]
elif kind == "big":
    gap = rng.randint(1, 10000)
    p = sorted(arr(n, 0, 10**6))
    v = arr(n, 1, 1000)
elif kind == "slow":
    gap = 10000
    p = [rng.choice([0, 1])] * n
    v = [1] * n
elif kind == "fast_ends":
    gap = 10000
    p = sorted(arr(n, 0, 100))
    v = [1000] * (n // 2) + [1] * (n - n // 2)
elif kind == "middle":
    gap = 1000
    third = n // 3
    p = [i * 20 for i in range(third)] + [500000] * (n - 2 * third) + [999000 - (third - i) * 20 for i in range(third)]
    p.sort()
    v = arr(n, 1, 2)
else:
    gap = 10000
    p = [10**6] * n
    v = arr(n, 1, 1000)
print(n, gap)
print(*p)
print(*v)
