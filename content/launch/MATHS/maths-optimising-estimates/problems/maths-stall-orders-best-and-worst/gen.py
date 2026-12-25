import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
M = 10**6
if kind == "tiny":
    m = rng.randint(1, n)
    a, b = arr(n, -9, 9), arr(m, -9, 9)
elif kind == "full":
    m = n
    a, b = arr(n, -9, 9), arr(m, -9, 9)
elif kind == "signs":
    m = rng.randint(1, n)
    a = arr(n, *rng.choice([(1, 9), (-9, -1), (0, 0), (-9, 9)]))
    b = arr(m, *rng.choice([(1, 9), (-9, -1), (0, 2), (-9, 9)]))
elif kind == "large":
    m = rng.randint(n // 2, n)
    a, b = arr(n, -M, M), arr(m, -M, M)
elif kind == "big":
    m = n
    a = [M - rng.randint(0, 9) for _ in range(n)]
    b = [M - rng.randint(0, 9) for _ in range(m)]
else:
    m = n // 2
    a = arr(n, -M, M)
    b = [-M + rng.randint(0, 9) if rng.random() < 0.5 else M - rng.randint(0, 9) for _ in range(m)]
print(n, m)
print(*a)
print(*b)
