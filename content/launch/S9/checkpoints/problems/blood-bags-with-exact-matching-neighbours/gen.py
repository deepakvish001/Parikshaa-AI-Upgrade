import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "one":
    c = [n]
    m = rng.choice([n - 1, max(0, n - 2)])
elif kind == "singles":
    c = [1] * n
    m = 0 if rng.random() < 0.7 else 1 if n > 1 else 0
elif kind in ("heavy", "heavylast", "edge"):
    k = rng.randint(2, max(2, n // 3))
    big = rng.randint(n // 2, n - k + 1) if n - k + 1 >= n // 2 else n - k + 1
    c = [1] * k
    c[0] = max(1, big)
    for _ in range(n - sum(c)):
        c[rng.randrange(1, k)] += 1
    if kind == "heavylast":
        c.reverse()
    rest = n - max(c)
    best = n - (2 * rest + 1)
    low = max(0, best)
    m = low if kind != "edge" else max(0, low - 1)
    m = min(m, n - k)
elif kind == "many":
    k = n // 2
    c = [2] * k
    c[0] += n - 2 * k
    m = 0
elif kind == "pairs":
    k = max(1, n // 2)
    c = [1] * k
    for _ in range(n - k):
        c[rng.randrange(k)] += 1
    m = rng.randint(0, n - k)
else:
    k = rng.randint(1, min(n, 4))
    c = [1] * k
    for _ in range(n - k):
        c[rng.randrange(k)] += 1
    m = rng.randint(0, n - 1)
print(n, len(c), m)
print(*c)
