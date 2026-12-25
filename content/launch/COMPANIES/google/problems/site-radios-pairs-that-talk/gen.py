import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
n = A[1]
d = 1
if kind == "small":
    d = rng.randint(1, 4)
    rows = [(rng.randint(0, 12), rng.randint(0, 12)) for _ in range(n)]
elif kind == "one":
    rows = [(rng.randint(0, 15), rng.randint(0, 15)) for _ in range(n)]
elif kind == "same":
    d = rng.randint(1, 3)
    rows = [(rng.choice([3, 3 + d, 3 + 2 * d]), rng.choice([d - 1, d, 2 * d])) for _ in range(n)]
elif kind == "exact":
    d = rng.randint(1, 3)
    rows = [(d * rng.randint(0, 4), d * rng.randint(0, 3)) for _ in range(n)]
elif kind == "jam":
    d = 30
    rows = [(rng.randint(0, 10), rng.randint(0, 40)) for _ in range(n)]
elif kind == "large":
    d = rng.randint(1, 1000)
    rows = [(rng.randint(0, 10 ** 6), rng.randint(0, 10 ** 6)) for _ in range(n)]
elif kind == "allreach":
    rows = [(rng.randint(0, 10 ** 6), 10 ** 6) for _ in range(n)]
elif kind == "line":
    rows = [(i * 16, 10 ** 6) for i in range(n)]
    rng.shuffle(rows)
elif kind == "onesided":
    rows = [(i * 16, 10 ** 6 if i % 2 else rng.randint(0, 20)) for i in range(n)]
    rng.shuffle(rows)
elif kind == "clusters":
    d = 500000
    rows = [(rng.choice([0, 500000, 10 ** 6]), rng.choice([499999, 500000, 10 ** 6])) for _ in range(n)]
elif kind == "crowd":
    # many radios on a short stretch: short lines, so the file holds more of them
    d = rng.randint(1, 5)
    rows = [(rng.randint(0, 99), rng.choice([99, 99, rng.randint(10, 99)])) for _ in range(n)]
elif kind == "deaf":
    rows = [(rng.randint(0, 10 ** 6), 10 ** 6 if rng.random() < 0.5 else 0) for _ in range(n)]
print(n, d)
for a, b in rows:
    print(a, b)
