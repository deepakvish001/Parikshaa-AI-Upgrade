import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 999999999
if kind == "small":
    a = arr(n, 0, 7)
    k = rng.randint(0, 12)
elif kind == "zero":
    a = [rng.choice([0, 1, 2, 4, 8, 3]) for _ in range(n)]
    k = 0
elif kind == "same":
    v = rng.randint(1, 9)
    a = [v] * n
    k = 2 * v * rng.randint(0, 3)
elif kind == "exact":
    a = arr(n, 0, 15)
    i = rng.randrange(n)
    j = rng.randint(i, n - 1)
    x = 0
    for v in a[i:j + 1]:
        x ^= v
    k = sum(a[i:j + 1]) - x
elif kind == "bits":
    a = [1 << rng.randint(0, 29) for _ in range(n)]
    k = rng.choice([0, 1 << rng.randint(1, 30)])
elif kind == "all":
    a = arr(n, 0, top)
    k = 10**14
elif kind == "none":
    a = arr(n, 1, top)
    k = 0
elif kind == "half":
    a = [top] * n
    k = 2 * top * (n // 4)
elif kind == "wide":
    a = arr(n, 0, top)
    k = rng.randint(10**12, 4 * 10**13)
elif kind == "disjoint":
    a = [0] * n
    for b in range(30):
        a[rng.randrange(n)] |= 1 << b
    k = 0
elif kind == "big":
    a = [top - rng.randint(0, 3) for _ in range(n)]
    k = 10**14 - rng.randint(0, 100)
print(n, k)
print(*a)
