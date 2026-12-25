import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    w = rng.randint(0, 3)
    r = arr(n, 1, 20)
    k = rng.randint(1, 8)
elif kind == "nowaste":
    w = 0
    r = arr(n, 1, 12)
    k = rng.randint(1, 10)
elif kind == "tight":
    w = rng.randint(3, 8)
    r = arr(n, 1, 8)
    k = rng.randint(1, 12)
elif kind == "same":
    w = rng.randint(0, 4)
    r = [rng.randint(5, 20)] * n
    k = rng.randint(1, 10)
elif kind == "one_long":
    w = rng.randint(0, 2)
    r = [1] * (n - 1) + [rng.randint(15, 25)]
    k = rng.randint(1, 6)
elif kind == "big":
    w = rng.randint(0, 1000)
    r = arr(n, 1, 10**9)
    k = rng.randint(1, 10**9)
elif kind == "huge_k":
    w = 0
    r = arr(n, 10**9 - 50, 10**9)
    k = 10**9
elif kind == "waste":
    w = 1000
    r = arr(n, 1, 10**9)
    k = 10**9
elif kind == "none":
    w = 1000
    r = arr(n, 1, 900)
    k = 10**9
else:
    w = 1
    r = [10**9] * n
    k = 1
rng.shuffle(r)
print(n, k, w)
print(*r)
