import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 1, 10**9)
elif kind == "small":
    a = arr(n, 1, 4)
elif kind == "two":
    a = arr(n, 1, 2)
elif kind == "same":
    a = [rng.randint(1, 10**9)] * n
elif kind == "up":
    a = sorted(arr(n, 1, 10**9))
elif kind == "down":
    a = sorted(arr(n, 1, 10**9), reverse=True)
elif kind == "valley":
    half = sorted(rng.sample(range(1, 10**6), n // 2), reverse=True)
    a = half + [x + 0 for x in half[::-1]]
    a += [1] * (n - len(a))
elif kind == "hill":
    half = sorted(arr(n // 2, 1, 10**9))
    a = half + half[::-1]
    a += [1] * (n - len(a))
elif kind == "perm":
    a = perm(n)
elif kind == "teeth":
    a = [10**9 - rng.randint(0, 1) if i % 3 == 0 else rng.randint(1, 3) for i in range(n)]
else:
    a = [10**9] * (n // 2) + sorted(arr(n - n // 2, 1, 10**9 - 1), reverse=True)
print(len(a))
print(*a)
