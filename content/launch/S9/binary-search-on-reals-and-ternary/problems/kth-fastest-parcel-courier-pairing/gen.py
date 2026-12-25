import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = max(1, A[3])
if kind == "small":
    d, s = arr(n, 1, 12), arr(m, 1, 6)
elif kind == "same":
    d, s = [rng.randint(1, 9)] * n, [rng.randint(1, 5)] * m
elif kind == "few":
    d, s = [rng.choice([4, 6]) for _ in range(n)], [rng.choice([2, 3]) for _ in range(m)]
elif kind == "close":
    d, s = arr(n, 9995, 10000), arr(m, 9995, 10000)
elif kind == "big":
    d, s = arr(n, 1, 10000), arr(m, 1, 10000)
elif kind == "near":
    d, s = arr(n, 9000, 10000), arr(m, 9000, 10000)
else:
    d, s = arr(n, 1, 10000), arr(m, 1, 3)
mode = A[4] % 4
total = n * m
k = [rng.randint(1, total), 1, total, max(1, total - rng.randint(0, 3))][mode]
print(n, m, k)
print(*d)
print(*s)
