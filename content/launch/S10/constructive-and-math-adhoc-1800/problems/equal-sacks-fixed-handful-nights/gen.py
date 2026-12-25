import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind == "small":
    n = rng.randint(1, 4)
    k = rng.randint(1, n)
    a = [rng.randint(1, 5) for _ in range(n)]
elif kind == "near":
    n = rng.randint(3, 4)
    k = n - 1
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "equal":
    n = rng.randint(1, 4)
    k = rng.randint(1, n)
    a = [rng.randint(1, 5)] * n
else:
    n = 100000
    if kind == "rand":
        k = rng.randint(1, n)
        a = arr(n, 1, 100000)
    elif kind == "one":
        k = n - 1
        a = [100000] * n
        a[rng.randrange(n)] = 1
    elif kind == "tight":
        k = n - 1
        a = arr(n, 99990, 100000)
        a[0] = 1
    elif kind == "single":
        k = 1
        a = [100000] * n
        a[0] = 1
    elif kind == "wide":
        k = n - 1
        a = [1] * (n // 2) + [100000] * (n - n // 2)
    elif kind == "half":
        k = n // 2
        a = [1] * (n - 1) + [100000]
    else:
        k = 99991
        a = arr(n, 1, 100000)
    rng.shuffle(a)
print(n, k)
print(*a)
