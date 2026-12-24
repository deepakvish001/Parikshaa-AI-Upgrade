import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, price, kind = A[1], A[2], A[3], A[4]
print(n)
if kind == "up":
    print(*range(1, n + 1))
else:
    print(*arr(n, 1, top))
if kind == "up":
    print(*[99999] * n)
else:
    print(*arr(n, 1, price))
