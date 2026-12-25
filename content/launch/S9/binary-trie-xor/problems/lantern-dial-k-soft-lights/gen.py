import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 2**30
k = 0
if kind == "tiny":
    a = arr(n, 0, 15)
elif kind == "small":
    a = arr(n, 0, 63)
elif kind == "same":
    a = [rng.randrange(64)] * n
    for _ in range(n // 3):
        a[rng.randrange(n)] = rng.randrange(64)
elif kind == "balanced":
    a = [(i % 2) * 32 + rng.randrange(32) for i in range(n)]
    k = rng.randint(n // 2 + 1, n)
elif kind == "lopsided":
    a = [rng.randrange(4) if i < n - n // 4 else 32 + rng.choice([0, 0, 1]) for i in range(n)]
    k = max(1, n // 4)
elif kind == "all":
    a = arr(n, 0, 63)
    k = n
elif kind == "one":
    a = arr(n, 32, 63)
    k = 1
elif kind == "rand":
    a = arr(n, 0, top - 1)
    k = max(1, n // 2)
elif kind == "bigk":
    a = arr(n, 0, top - 1)
    k = n - rng.randint(0, 2)
elif kind == "pairs":
    a = []
    while len(a) < n:
        v = rng.randrange(top) & ~1
        a += [v, v | 1]
    a = a[:n]
    k = n // 2 + 1
elif kind == "cluster":
    base = top - 5000
    a = arr(n, base, top - 1)
    k = rng.randint(1, n)
else:
    a = [rng.choice([0, top - 1]) for _ in range(n)]
    k = n // 2 + 1
if k < 1 or k > n:
    k = rng.randint(1, n)
rng.shuffle(a)
print(n, k)
print(*a)
