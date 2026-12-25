import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 0, 100000)
elif kind == "small":
    a = arr(n, 0, 7)
elif kind == "zeros":
    a = [0] * n
elif kind == "same":
    a = [rng.randint(1, 100000)] * n
elif kind == "bits":
    a = [1 << rng.randint(0, 3) for _ in range(n)]
elif kind == "covered":
    a = [65535] + arr(n - 1, 0, 65535)
    rng.shuffle(a)
elif kind == "distinctbits":
    a = [1 << (i % 16) for i in range(n)]
    rng.shuffle(a)
else:
    a = arr(n, 0, 3)
print(n)
print(*a)
