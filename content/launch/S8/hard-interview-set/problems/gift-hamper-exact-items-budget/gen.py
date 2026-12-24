import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
k = rng.randint(1, n)
if mode == "tiny":
    price = arr(n, 1, 8)
elif mode == "big":
    price = arr(n, 9 * 10**8, 10**9)
else:
    price = arr(n, 1, 1000)
if mode == "half":
    k = n // 2
    price = arr(n, 9 * 10**8, 10**9)
pick = sum(rng.sample(price, k))
lo = max(0, pick - rng.randint(0, max(1, pick // 8)))
hi = pick + rng.randint(0, max(1, pick // 8))
print(n, k, lo, hi)
print(*price)
