import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
print(n, m)
TOP = 10**6
favourite = rng.randrange(m)
for i in range(n):
    if kind == "same":
        row = [7] * m
    elif kind == "zero":
        row = [0] * m
    elif kind == "column":
        row = [rng.randint(50, 90) for _ in range(m)]
        row[favourite] = rng.randint(0, 3)
    elif kind == "two":
        row = [rng.randint(0, 1) for _ in range(m)]
    elif kind == "big":
        row = [rng.randint(TOP - 5, TOP) for _ in range(m)]
    elif kind == "max":
        row = [TOP] * m
    elif kind == "small":
        row = arr(m, 0, 9)
    else:
        row = arr(m, 0, TOP)
    print(*row)
