import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
if kind == "rand":
    year = arr(n, 1, rng.randint(2, 6))
elif kind == "two":
    year = arr(n, 1, 2)
elif kind == "one":
    year = [rng.randint(1, 100000)] * n
elif kind == "distinct":
    year = rng.sample(range(1, 100001), n)
elif kind in ("square", "swing"):
    k = max(1, int(n ** 0.5))
    year = [100000 - (i % k) for i in range(n)]
    rng.shuffle(year)
elif kind == "sorted":
    year = sorted(arr(n, 1, max(2, int(n ** 0.5))))
elif kind == "stairs":
    year = []
    c = 1
    while len(year) < n:
        year += [100001 - c] * min(c, n - len(year))
        c += 1
    if rng.random() < 0.5:
        rng.shuffle(year)
else:
    year = arr(n, 99990, 100000)
print(n, q)
print(*year)
for i in range(q):
    if kind == "swing":
        if i % 2:
            a = rng.randint(1, max(1, n // 20))
            b = rng.randint(n - n // 20, n) if n > 20 else n
        else:
            a = rng.randint(max(1, n // 2 - 5), n // 2 + 1)
            b = rng.randint(a, min(n, a + 5))
    elif kind == "stairs" and i % 2:
        a, b = rng.randint(1, max(1, n // 10)), rng.randint(max(1, n - n // 10), n)
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    print(min(a, b), max(a, b))
