import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, d, top = A[1], A[2], A[3], A[4]
u, v = arr(n - 1, 1, top), arr(n - 1, 1, top)
if kind == "even":
    v = u[:]
elif kind == "same":
    u, v = [u[0]] * (n - 1), [v[0]] * (n - 1)
elif kind == "rise":
    # the float is pushed up almost always
    u, v = [top] * (n - 1), arr(n - 1, 1, 2)
elif kind == "sink":
    u, v = arr(n - 1, 1, 2), [top] * (n - 1)
elif kind == "trap":
    # pushed towards the middle: very long waits
    for i in range(n - 1):
        hi, lo = max(u[i], v[i]), min(u[i], v[i])
        u[i], v[i] = (hi, lo) if 2 * i < n else (lo, hi)
elif kind == "zigzag":
    for i in range(n - 1):
        u[i], v[i] = (top, 1) if i % 2 else (1, top)
print(n, d)
for a, b in zip(u, v):
    print(a, b)
