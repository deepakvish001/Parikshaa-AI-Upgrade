import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "random":
    t = arr(n, 1, 20)
elif kind == "up":
    t = sorted(arr(n, 1, 20))
elif kind == "down":
    t = sorted(arr(n, 1, 20), reverse=True)
elif kind == "same":
    t = [rng.randint(1, 9)] * n
elif kind == "big":
    t = arr(n, 1, top)
elif kind == "first":
    t = [top] + [1] * (n - 1)
elif kind == "last":
    t = [1] * (n - 1) + [top]
elif kind == "desc":
    t = list(range(top, top - n, -1))
else:
    t = [top // 2] + arr(n - 1, 1, 1000)
    if n > 1:
        t[n // 2] = top
print(n)
print(*t)
