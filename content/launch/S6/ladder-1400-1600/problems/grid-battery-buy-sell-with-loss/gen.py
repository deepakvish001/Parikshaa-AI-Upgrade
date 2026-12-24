import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, P = A[1], A[2], A[3]
if kind == "random":
    f = rng.randint(0, P // 3)
    price = arr(n, 1, P)
elif kind == "free":
    f = 0
    price = arr(n, 1, P)
elif kind == "waves":
    f = rng.randint(0, 3)
    price = sorted(arr(n, 1, P))
    for i in range(0, n - 1, 3):
        price[i], price[i + 1] = price[i + 1], price[i]
else:
    f = P
    price = arr(n, 1, P)
print(n, f)
print(*price)
