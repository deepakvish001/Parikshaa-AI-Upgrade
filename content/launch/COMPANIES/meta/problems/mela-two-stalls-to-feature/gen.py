import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
g = rng.randint(1, max(1, n // 2 + 1))
c = rng.randint(0, 4)
r = arr(n, -10, 10)
k = arr(n, 1, 3)
if kind == "one":
    k = [7] * n
elif kind == "two":
    k = arr(n, 1, 2)
elif kind == "ties":
    r = [5] * n
    c = 0
elif kind == "far":
    g = max(1, n - 1)
elif kind == "none":
    g = n
elif kind == "neg":
    r = arr(n, -100, -50)
elif kind == "rare":
    k = [1] * n
    k[rng.randrange(n)] = 2
elif kind in ("big", "bigwalk", "bigneg", "blocks"):
    r = arr(n, 9 * 10**8, 10**9)
    k = arr(n, 1, 100000)
    g = 1
    c = 0
    if kind == "bigwalk":
        c = 100000
        g = n // 2
        r = arr(n, -10**9, 10**9)
    elif kind == "bigneg":
        r = arr(n, -10**9, -9 * 10**8)
        c = 100000
        g = n - 1
        k = [1] * (n - 1) + [2]
    elif kind == "blocks":
        k = [1] * (n // 2) + [2] * (n - n // 2)
        c = 1
print(n, g, c)
print(*r)
print(*k)
