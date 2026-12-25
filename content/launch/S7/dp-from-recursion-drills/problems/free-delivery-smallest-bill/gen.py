import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, lo, hi, share = A[1], A[2], A[3], A[4]
price = arr(n, lo, hi)
t = max(1, min(100000, sum(price) * share // 100 + rng.randint(0, 2)))
print(n, t)
print(*price)
