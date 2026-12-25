import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    m = rng.randint(2, 4)
    k = rng.randint(1, m - 1)
    price = rng.randint(1, 6)
    a = arr(n, 0, 14)
elif kind == "cheap":
    m = rng.randint(2, 4)
    k = 1
    price = rng.randint(1, 3)
    a = arr(n, 0, 16)
elif kind == "random":
    m = rng.randint(2, 20)
    k = rng.randint(1, m - 1)
    price = rng.randint(1, 10**5)
    a = arr(n, 0, big)
elif kind == "huge":
    m, k, price = big, 1, big
    a = [big - 1] * n
elif kind == "two":
    m, k, price = 2, 1, 1
    a = [big] * n
elif kind == "costly":
    m, k, price = 2, 1, big
    a = arr(n, big // 2, big)
elif kind == "shared":
    m, k = 10, 3
    price = 20000
    a = [rng.randint(1, 9) * 10**rng.randint(0, 8) for _ in range(n)]
else:
    m, k, price = 3, 2, 50
    a = [3**rng.randint(0, 18) for _ in range(n)]
print(n, m, k, price)
print(*a)
