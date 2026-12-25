import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "equal":
    x = rng.randint(1, 5)
    a, b = [x] * n, [x] * n
elif kind == "slowwrite":
    a, b = arr(n, 1, 3), arr(n, 5, 9)
elif kind == "slowweigh":
    a, b = arr(n, 5, 9), arr(n, 1, 3)
elif kind == "middle":
    a, b = arr(n, 1, 3), arr(n, 1, 3)
    a[n // 2] = 20
    b[n // 2] = 20
elif kind == "turn":
    h = n // 2
    a = arr(h, 800, 1000) + arr(n - h, 1, 50)
    b = arr(h, 1, 50) + arr(n - h, 800, 1000)
elif kind == "max":
    a, b = [1000] * n, [1000] * n
elif kind == "big":
    a, b = arr(n, 1, 1000), arr(n, 1, 1000)
else:
    a, b = arr(n, 1, 6), arr(n, 1, 6)
print(n)
print(*a)
print(*b)
