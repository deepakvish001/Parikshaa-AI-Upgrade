import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
if kind == "rand":
    year = arr(n, 1, rng.randint(2, 8))
elif kind == "high":
    year = arr(n, 99800, 100000)
elif kind == "top":
    year = rng.sample(range(100000 - n + 1, 100001), n)
elif kind == "one":
    year = [rng.choice([1, 100000, rng.randint(1, 100000)])] * n
elif kind == "distinct":
    year = rng.sample(range(1, 100001), n)
elif kind == "pairs":
    base = rng.sample(range(1, 100001), (n + 1) // 2)
    year = [v for v in base for _ in range(2)][:n]
    if rng.random() < 0.5:
        rng.shuffle(year)
elif kind == "edges":
    year = [rng.choice([1, 315, 316, 317, 631, 632, 633, 99855, 99856, 100000]) for _ in range(n)]
else:
    year = arr(n, 1, 100000)
print(n, q)
print(*year)
for i in range(q):
    if kind in ("distinct", "top") or (kind == "pairs" and i % 2):
        a = rng.randint(1, max(1, n // 8))
        b = rng.randint(max(a, n - n // 8), n)
    else:
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    odd = set()
    if n <= 100:
        for v in year[a - 1:b]:
            odd ^= {v}
        k = max(1, min(n, rng.choice([1, len(odd), len(odd) + 1, rng.randint(1, max(1, len(odd)))])))
    elif kind in ("distinct", "top"):
        k = rng.randint((b - a + 1) // 2, b - a + 1)
    elif kind in ("rand", "edges", "one", "high"):
        k = rng.randint(1, 3 if kind != "high" else 120)
    else:
        k = rng.randint(1, max(1, (b - a + 1) // 3))
    print(a, b, min(k, n))
