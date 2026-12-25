import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    v = [(rng.randint(0, 30), rng.randint(1, 8)) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "one":
    v = [(rng.randint(0, 40), rng.randint(1, 10)) for _ in range(n)]
    k = 1
elif kind == "all":
    v = [(rng.randint(0, 40), rng.randint(1, 10)) for _ in range(n)]
    k = n
elif kind == "same":
    s = rng.randint(0, 10000)
    v = [(s, rng.randint(1, 100)) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "two":
    a, b = rng.randint(0, 50), rng.randint(60, 100)
    v = [(rng.choice([a, b]), rng.randint(1, 9)) for _ in range(n)]
    k = rng.randint(1, max(1, n // 2))
elif kind == "far":
    v = [(rng.randint(0, 20), rng.randint(1, 3)) for _ in range(n - 1)] + [(10000, 100)]
    k = rng.randint(1, min(n, 3))
elif kind == "large":
    v = [(rng.randint(0, 10000), rng.randint(1, 100)) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "half":
    v = [(rng.randint(0, 10000), rng.randint(1, 100)) for _ in range(n)]
    k = n // 2
else:
    v = [(rng.choice([rng.randint(0, 100), rng.randint(9900, 10000)]), rng.choice([1, 100])) for _ in range(n)]
    k = max(1, n // 3)
print(n, k)
for a, b in v:
    print(a, b)
