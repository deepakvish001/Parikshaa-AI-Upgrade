import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
small = n <= 8
big = 10**15
if small:
    amount = rng.randint(1, 24)
    coins = arr(n, 1, 8)
    if kind == "large":
        coins = arr(n, 3, 30)
    elif kind == "ones":
        coins = [1] * n
    elif kind == "exact":
        coins = [min(2**i, 30) for i in range(n)]
    elif kind == "edge":
        coins = [1] + arr(n - 1, 2, 5)
else:
    amount = rng.randint(big // 2, big)
    coins = arr(n, 1, 10**9)
    if kind == "ones":
        coins = [1] * n
    elif kind == "large":
        coins = arr(n, 10**9 - 1000, 10**9)
    elif kind == "dense":
        coins = arr(n, 1, 1000)
    elif kind == "exact":
        coins = [min(2**i, 10**9) for i in range(n)]
    elif kind == "edge":
        coins = [1, 2, 4] + [10**9] * (n - 3)
        amount = big
    elif kind == "walk":
        coins = arr(n, 500, 10**6)
        amount = big - rng.randint(0, 1000)
coins.sort()
print(len(coins), amount)
print(*coins)
