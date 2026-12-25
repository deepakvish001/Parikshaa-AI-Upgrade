import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1


def few():
    x = 0
    for _ in range(rng.randint(1, 3)):
        x |= 1 << rng.randrange(m)
    return x


a = [rng.randint(0, full) for _ in range(n)]
f = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
v = [rng.randint(1, 10000) for _ in range(n)]
if kind != "random":
    a = [few() if rng.random() < 0.8 else 0 for _ in range(n)]
if kind == "one":
    f = [1] * n
elif kind == "two":
    f = [rng.randint(1, min(2, n)) for _ in range(n)]
elif kind == "king":
    for i in range(n):
        if rng.random() < 0.6:
            f[i], v[i] = 1, rng.randint(9990, 10000)
        else:
            v[i] = rng.randint(1, 9000)
elif kind == "chain":
    f = [rng.randint(1, min(3, n)) for _ in range(n)]
    a = [rng.choice([0, full, 1, full >> 1, full ^ 1]) for _ in range(n)]
elif kind == "full":
    a = [full] * n
elif kind == "ties":
    v = [rng.choice([5, 6]) for _ in range(n)]
    f = [rng.randint(1, min(3, n)) for _ in range(n)]
elif kind == "lone":
    a = [rng.randint(0, full) for _ in range(n)]
    f = [1] * n
    f[rng.randrange(n)] = min(2, n)
print(n, m)
print(*a)
print(*f)
print(*v)
