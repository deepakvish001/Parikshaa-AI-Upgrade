import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, k, n, T, D = A[1], A[2], A[3], A[4], A[5]
print(k, n)
if kind == "random":
    for t in sorted(arr(n, 0, T)):
        print(t, rng.randint(1, D))
elif kind == "long":
    for i in range(n):
        print(i, D)
else:
    for t in sorted(arr(n, 0, T)):
        print(t - t % 3, 3 * rng.randint(1, 3))
