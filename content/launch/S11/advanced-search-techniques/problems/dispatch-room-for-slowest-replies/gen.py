import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    k = rng.randint(1, n)
    rows = [(rng.randint(-20, 20), rng.randint(1, 5), rng.randint(0, 15)) for _ in range(n)]
elif kind == "flat":
    k = n
    w = rng.randint(1, 3)
    n = n - n % 2 or 2
    k = n
    rows = [(rng.randint(-30, 30), w, rng.randint(0, 3)) for _ in range(n)]
elif kind == "same":
    k = rng.randint(1, n)
    q = rng.randint(-10, 10)
    rows = [(q, rng.randint(1, 4), rng.randint(0, 9)) for _ in range(n)]
elif kind == "one":
    k = 1
    rows = [(rng.randint(-30, 30), rng.randint(1, 6), rng.randint(0, 40)) for _ in range(n)]
elif kind == "big":
    k = rng.randint(n // 2, n)
    rows = [(rng.randint(-10**6, 10**6), rng.randint(1, 1000), rng.randint(0, 10**6)) for _ in range(n)]
elif kind == "far":
    k = n
    rows = [(rng.choice([-10**6, 10**6]), 1000, 10**6) for _ in range(n)]
elif kind == "kone":
    k = 1
    rows = [(rng.randint(-10**6, 10**6), rng.randint(1, 1000), rng.randint(0, 10**6)) for _ in range(n)]
else:
    k = max(1, n // 10)
    rows = [(rng.randint(-10**6, -990000) if i % 2 else rng.randint(990000, 10**6), rng.randint(1, 1000), 0) for i in range(n)]
print(len(rows), min(k, len(rows)))
for r in rows:
    print(*r)
