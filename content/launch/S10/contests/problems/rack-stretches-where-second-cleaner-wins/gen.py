import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    f = arr(n, 0, 9)
    k = arr(n, 1, 5)
elif kind == "tiny":
    f = arr(n, 0, 3)
    k = arr(n, 1, 2)
elif kind == "zero":
    k = arr(n, 1, 6)
    f = [(x + 1) * rng.randint(0, 2) for x in k]
elif kind == "distinct":
    f = [1 << (i % 6) for i in range(n)]
    k = [100] * n
elif kind == "nolimit":
    f = arr(n, 0, 6)
    k = [10] * n
elif kind == "large":
    n = min(n, 40000)
    f = arr(n, 0, 10**9)
    k = arr(n, 1, 10**9)
elif kind == "mixed":
    f = arr(n, 0, 1000)
    k = arr(n, 1, 7)
elif kind == "allzero":
    f = [4] * n
    k = [3] * n
elif kind == "alt":
    f = [5] * n
    k = [9] * n
else:
    f = [i + 1 for i in range(n)]
    k = [10**6] * n
print(n)
print(*f)
print(*k)
