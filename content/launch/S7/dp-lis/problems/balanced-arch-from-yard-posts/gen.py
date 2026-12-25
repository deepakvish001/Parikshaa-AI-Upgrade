import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
print(n)
if kind == "up":
    print(*range(1, n + 1))
elif kind == "hill":
    k = n // 2
    print(*(sorted(arr(k, 1, top)) + sorted(arr(n - k, 1, top), reverse=True)))
else:
    print(*arr(n, 1, top))
