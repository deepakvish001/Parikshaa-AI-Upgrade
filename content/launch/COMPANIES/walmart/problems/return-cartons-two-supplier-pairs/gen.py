import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, k = A[1], A[2], A[3]
if kind == "random":
    units = arr(n, 1, max(2, 2 * k))
    sup = arr(n, 1, 3)
elif kind == "small":
    units = arr(n, 1, 6)
    sup = arr(n, 1, 4)
elif kind == "multiples":
    units = [k * rng.randint(1, 3) for _ in range(n)]
    sup = arr(n, 1, 3)
elif kind == "half":
    units = [(k // 2 or k) + k * rng.randint(0, 2) for _ in range(n)]
    sup = arr(n, 1, 3)
elif kind == "onesup":
    units = arr(n, 1, max(2, k))
    sup = [7] * n
elif kind == "big":
    units = [k] * n
    sup = [1 + i % 100 for i in range(n)]
elif kind == "two":
    units = [k] * n
    sup = [1 + (i >= n // 2) for i in range(n)]
else:
    units = arr(n, 1, 10**6)
    sup = arr(n, 1, 100)
units = [min(u, 10**6) for u in units]
print(n, k)
print(*units)
print(*sup)
