import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, s, kind = A[1], A[2], A[3]
top = 10**9
if kind == "small":
    s = min(s, n)
    t = rng.randint(0, 40)
    a = arr(n, 0, 7)
elif kind == "one":
    t = 1
    s = rng.randint(1, max(1, n - 1))
    a = arr(n, 0, 31)
elif kind == "power":
    s = 1
    t = 1 << rng.randint(0, 6)
    a = arr(n, 0, 31)
elif kind == "full":
    s = rng.randint(1, 3)
    t = rng.randint(n, 4 * n)
    a = arr(n, 0, 31)
elif kind == "spike":
    s = min(s, n)
    t = rng.randint(1, 60)
    a = [rng.randint(1, top)] + [0] * (n - 1)
elif kind == "frozen":
    s = n
    t = rng.randint(1, 100)
    a = arr(n, 0, 9)
elif kind == "huge":
    t = rng.randint(10**17, 10**18)
    a = arr(n, 0, top)
elif kind == "allbits":
    t = (1 << 17) - 1
    a = arr(n, 0, top)
elif kind == "top":
    t = (1 << 59) - 1
    a = arr(n, 10**8, top)
elif kind == "wrap":
    t = (1 << 32) + rng.randint(0, 50)
    a = arr(n, 0, top)
elif kind == "mid":
    s = rng.randint(1, 100)
    t = 10**18 - rng.randint(0, 1000)
    a = [top] * n
elif kind == "far":
    s = n // 2
    t = 10**18 - 1
    a = arr(n, 0, top)
print(n, s, t)
print(*a)
