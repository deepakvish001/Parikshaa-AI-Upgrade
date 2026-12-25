import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, c, kind = A[1], A[2], A[3]
if kind == "tiny":
    a = arr(n, 1, 30)
elif kind == "mid":
    a = arr(n, 1, 300)
elif kind == "equal":
    a = [rng.randint(2, 60)] * n
elif kind == "near":
    g = rng.randint(7, 40)
    a = [max(1, g * rng.randint(1, 8) - rng.randint(0, 2)) for _ in range(n)]
elif kind == "large":
    a = arr(n, 1, 500000)
elif kind == "top":
    a = arr(n, 499000, 500000)
elif kind == "multiples":
    a = [12345 * rng.randint(1, 40) - rng.randint(0, 3) for _ in range(n)]
else:
    a = [500000] * (n - 1) + [1]
print(n, c)
print(*a)
