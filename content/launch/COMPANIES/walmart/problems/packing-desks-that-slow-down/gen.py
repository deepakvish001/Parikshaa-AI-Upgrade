import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    p = rng.randint(1, n)
    m = rng.randint(1, 12)
    rows = [(rng.randint(1, 8), rng.randint(0, 5)) for _ in range(n)]
elif kind == "tired":
    p = rng.randint(1, max(1, n - 1))
    m = rng.randint(4, 15)
    rows = [(1, rng.randint(6, 30)) if rng.random() < 0.5 else (rng.randint(5, 12), 0) for _ in range(n)]
elif kind == "same":
    p = rng.randint(1, n)
    m = rng.randint(1, 15)
    one = (rng.randint(1, 5), rng.randint(0, 3))
    rows = [one] * n
elif kind == "one":
    p = 1
    m = rng.randint(1, 14)
    rows = [(rng.randint(1, 9), rng.randint(0, 9)) for _ in range(n)]
elif kind == "large":
    p = rng.randint(n // 4 + 1, n)
    m = rng.randint(90000, 100000)
    rows = [(rng.randint(1, 10000), rng.randint(0, 100)) for _ in range(n)]
elif kind == "huge":
    p = rng.randint(1, min(3, n))
    m = 100000
    rows = [(rng.randint(9000, 10000), rng.randint(90, 100)) for _ in range(n)]
elif kind == "allplugs":
    p = n
    m = 100000
    rows = [(rng.randint(5000, 10000), 0) for _ in range(n)]
elif kind == "trap":
    p = n // 3
    m = 100000
    rows = [(1, 100) if i % 2 == 0 else (rng.randint(50, 60), 0) for i in range(n)]
    rng.shuffle(rows)
print(n, p, m)
for t, d in rows:
    print(t, d)
