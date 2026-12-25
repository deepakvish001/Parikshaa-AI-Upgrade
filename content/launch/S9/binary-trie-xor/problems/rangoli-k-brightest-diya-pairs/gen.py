import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
pairs = n * (n - 1) // 2
top = 2**30
k = rng.randint(1, pairs)
if kind == "tiny":
    a = arr(n, 0, 7)
elif kind == "small":
    a = arr(n, 0, 63)
elif kind == "big":
    a = arr(n, 0, top - 1)
elif kind == "same":
    a = [rng.randrange(top)] * n
elif kind == "two":
    a = [0 if i % 2 else top - 1 for i in range(n)]
elif kind == "one":
    a = arr(n, 0, 63)
    k = 1
elif kind == "all":
    a = [rng.choice([top - 1 - rng.randrange(8), rng.randrange(8)]) for _ in range(n)]
    k = pairs
elif kind == "star":
    a = [rng.randrange(4) for _ in range(n)]
    a[0] = top - 1
    k = n - 1
elif kind == "half":
    a = arr(n, 0, top - 1)
    k = pairs // 2
elif kind == "full":
    a = arr(n, top // 2, top - 1)
    a[: n // 2] = arr(n // 2, 0, 1000)
    k = pairs
elif kind == "few":
    values = arr(5, 0, top - 1)
    a = [rng.choice(values) for _ in range(n)]
    k = pairs // 3 + 1
else:
    base = rng.randrange(top - 70000)
    a = [base + rng.randrange(65536) for _ in range(n)]
    k = pairs * 2 // 3
rng.shuffle(a)
print(n, k)
print(*a)
