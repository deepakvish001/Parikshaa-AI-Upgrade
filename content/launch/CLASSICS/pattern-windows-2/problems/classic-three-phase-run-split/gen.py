import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 0, 9)
elif kind == "small":
    a = arr(n, 0, 2)
elif kind == "zero":
    a = [0] * n
elif kind == "equal":
    a = [rng.randint(1, 10**4)] * n
elif kind == "max":
    a = [10**4] * n
elif kind == "up":
    a = sorted(arr(n, 0, 10**4))
elif kind == "down":
    a = sorted(arr(n, 0, 10**4), reverse=True)
elif kind == "zstart":
    a = [0] * (n // 2) + arr(n - n // 2, 0, 3)
elif kind == "zend":
    a = arr(n // 2, 0, 3) + [0] * (n - n // 2)
elif kind == "sparse":
    a = [0] * n
    for _ in range(rng.randint(1, 4)):
        a[rng.randrange(n)] = rng.choice((1, 2, 4))
elif kind == "bigfirst":
    a = [10**4] + [0] * (n - 1)
elif kind == "biglast":
    a = [0] * (n - 1) + [10**4]
else:
    a = arr(n, 0, 10**4)
print(n)
print(*a)
