import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[3]
n = A[1]
k = A[2]
if kind == "max":
    v = [10**9] * n
elif kind == "min":
    v = [-10**9] * n
elif kind == "zero":
    v = [0] * n
elif kind == "alt":
    v = [10**9 if i % 2 == 0 else -10**9 for i in range(n)]
elif kind == "small":
    v = arr(n, -9, 9)
elif kind == "tail":
    v = [0] * n
    v[-1] = 7
    v[n // 2] = -3
else:
    v = arr(n, -10**9, 10**9)
print(n, k)
print(*v)
