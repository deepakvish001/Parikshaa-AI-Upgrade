import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind, q = A[0], A[1], A[2]
full = 2 ** 30 - 1


def near():
    r = rng.randint(0, 4)
    if r == 0:
        return rng.randint(1, 60)
    if r == 1:
        return 2 ** rng.randint(1, 9) - 1
    if r == 2:
        return full - rng.randint(0, 200)
    if r == 3:
        return 2 ** rng.randint(0, 9)
    return rng.randint(1, 2000)


def one():
    k = rng.randint(1, 29)
    if kind == "near":
        return near()
    if kind == "uniform":
        return rng.randint(1, full)
    if kind == "single":
        return 1 << rng.randint(18, 29)
    if kind == "top":
        return full ^ ((1 << rng.randint(0, 29)) - 1)
    if kind == "bottom":
        return (1 << rng.randint(1, 30)) - 1
    if kind == "few":
        v = 0
        for _ in range(rng.randint(1, 3)):
            v |= 1 << rng.randint(0, 29)
        return v
    return ((1 << k) - 1) << rng.randint(0, 30 - k)


print(q)
print(*[one() for _ in range(q)])
