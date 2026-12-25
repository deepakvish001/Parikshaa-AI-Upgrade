import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "rand":
    p = arr(n - 1, 0, 10**9)
elif kind == "small":
    p = arr(n - 1, 0, 20)
elif kind == "max":
    p = [10**9] * (n - 1)
elif kind == "zero":
    p = [0] * (n - 1)
elif kind == "leafonly":
    p = [rng.randint(1, 10**9)] + [0] * (n - 2)
elif kind == "star":
    p = [0] * (n - 2) + [10**9]
else:
    p = [10**9 - i for i in range(n - 1)]
print(n)
print(*p)
